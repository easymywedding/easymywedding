
'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, writeBatch } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useMemo, useState, useEffect, useCallback } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import type { Vendor, ListingType } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChevronsUpDown, Save } from 'lucide-react';
import { vendorCategories } from '@/lib/data';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

type VendorWithChanges = Vendor & { hasChanged?: boolean };

export default function VendorRankManagementPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [vendors, setVendors] = useState<VendorWithChanges[]>([]);
  const [hasChanges, setHasChanges] = useState(false);

  const vendorsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'vendors') : null),
    [firestore]
  );
  
  const { data: initialVendors, isLoading: isVendorsLoading } = useCollection<Vendor>(vendorsQuery);

  const rebalanceRanks = useCallback((currentVendors: VendorWithChanges[]): VendorWithChanges[] => {
    const listingOrder: ListingType[] = ['Sponsored', 'Premium', 'Free'];
    let globalRank = 1;
    let changed = false;

    const newVendors = [...currentVendors].sort((a, b) => {
        const tierIndexA = listingOrder.indexOf(a.listingType || 'Free');
        const tierIndexB = listingOrder.indexOf(b.listingType || 'Free');
        if (tierIndexA !== tierIndexB) {
            return tierIndexA - tierIndexB;
        }
        return (a.priorityRank || Infinity) - (b.priorityRank || Infinity);
    });

    const finalVendors: VendorWithChanges[] = [];

    listingOrder.forEach(tier => {
        const tierVendors = newVendors
            .filter(v => (v.listingType || 'Free') === tier)
            .sort((a, b) => (a.priorityRank || Infinity) - (b.priorityRank || Infinity));

        tierVendors.forEach(vendor => {
            if (vendor.priorityRank !== globalRank) {
                vendor.priorityRank = globalRank;
                if (!vendor.hasChanged) { // Only mark as changed if it's an auto-rebalance, not a user-initiated one.
                    vendor.hasChanged = true;
                    changed = true;
                }
            }
            finalVendors.push(vendor);
            globalRank++;
        });
    });

    if (changed) {
        setHasChanges(true);
    }
    
    // Sort final array by rank for display
    return finalVendors.sort((a,b) => (a.priorityRank || Infinity) - (b.priorityRank || Infinity));
  }, []);

  useEffect(() => {
    if (initialVendors) {
        // Ensure every vendor has a listingType, defaulting to 'Free'.
        const vendorsWithDefaults = initialVendors.map(v => ({
            ...v,
            listingType: v.listingType || 'Free',
            featured: v.featured || false,
        }));
        
        const rebalancedVendors = rebalanceRanks(vendorsWithDefaults);
        setVendors(rebalancedVendors);
    }
  }, [initialVendors, rebalanceRanks]);


  if (!isUserLoading && !user) {
    router.push('/login?redirect=/admin/ranking');
  }

  const handleListingTypeChange = (vendorId: string, newType: ListingType) => {
    setVendors(prevVendors => {
        let vendorsWithChange = prevVendors.map(v => 
            v.id === vendorId ? { ...v, listingType: newType, hasChanged: true } : v
        );
        return rebalanceRanks(vendorsWithChange);
    });
    setHasChanges(true);
  };

  const handleFeaturedChange = (vendorId: string, isFeatured: boolean) => {
    setVendors(prevVendors => 
        prevVendors.map(v =>
            v.id === vendorId ? { ...v, featured: isFeatured, hasChanged: true } : v
        )
    );
    setHasChanges(true);
  };

  const handleRankChange = (vendorId: string, newRankStr: string) => {
     if (newRankStr === '') {
        return;
    }
    const newRank = parseInt(newRankStr, 10);
    if (isNaN(newRank)) return;

    setVendors(prevVendors => {
        const vendorToMoveIdx = prevVendors.findIndex(v => v.id === vendorId);
        if (vendorToMoveIdx === -1) return prevVendors;

        const updatedVendors = [...prevVendors];
        updatedVendors[vendorToMoveIdx] = { ...updatedVendors[vendorToMoveIdx], priorityRank: newRank, hasChanged: true };
        
        return rebalanceRanks(updatedVendors);
    });
     setHasChanges(true);
  };

  const handleSaveChanges = async () => {
    if (!firestore) return;
    const batch = writeBatch(firestore);
    const vendorsToUpdate = vendors.filter(v => v.hasChanged);

    if (vendorsToUpdate.length === 0) {
        toast({ title: 'No changes to save.' });
        return;
    }

    vendorsToUpdate.forEach(vendor => {
        const vendorRef = doc(firestore, 'vendors', vendor.id);
        batch.update(vendorRef, { 
            listingType: vendor.listingType,
            priorityRank: vendor.priorityRank,
            featured: vendor.featured,
        });
    });

    try {
        await batch.commit();
        setVendors(prev => prev.map(v => ({...v, hasChanged: false})));
        setHasChanges(false);
        toast({ title: 'Success!', description: 'Vendor rankings have been updated.' });
    } catch (error) {
        console.error('Error saving vendor ranks:', error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not save changes.' });
    }
  };

  const filteredVendors = useMemo(() => {
    if (selectedCategory === 'all') {
      return vendors;
    }
    return vendors.filter(v => v.category === selectedCategory);
  }, [vendors, selectedCategory]);

  const vendorsByTier = (tier: ListingType) => {
    return filteredVendors
        .filter(v => v.listingType === tier)
        .sort((a, b) => (a.priorityRank || Infinity) - (b.priorityRank || Infinity));
  }
  
  const getListingTypeVariant = (listingType?: 'Free' | 'Premium' | 'Sponsored') => {
    switch (listingType) {
      case 'Sponsored': return 'default';
      case 'Premium': return 'secondary';
      default: return 'outline';
    }
  }

  const renderTierTable = (tier: ListingType) => {
    const tierVendors = vendorsByTier(tier);
    
    if(tierVendors.length === 0) {
        return <div className="text-center text-muted-foreground py-8">No vendors in this tier for the selected category.</div>
    }

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[80px]">Rank</TableHead>
                        <TableHead>Vendor</TableHead>
                        <TableHead>Listing Type</TableHead>
                        <TableHead>Featured</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {tierVendors.map(vendor => (
                        <TableRow key={vendor.id} className={vendor.hasChanged ? 'bg-yellow-100/50 dark:bg-yellow-900/20' : ''}>
                            <TableCell>
                                <Input
                                    type="number"
                                    value={vendor.priorityRank || ''}
                                    onChange={(e) => handleRankChange(vendor.id, e.target.value)}
                                    className="h-8 w-16"
                                />
                            </TableCell>
                            <TableCell className="font-medium">{vendor.businessName}</TableCell>
                            <TableCell>
                                <Select
                                    value={vendor.listingType}
                                    onValueChange={(value: ListingType) => handleListingTypeChange(vendor.id, value)}
                                >
                                    <SelectTrigger className="h-8 w-[140px]">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Sponsored">Sponsored</SelectItem>
                                        <SelectItem value="Premium">Premium</SelectItem>
                                        <SelectItem value="Free">Free</SelectItem>
                                    </SelectContent>
                                </Select>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center space-x-2">
                                    <Switch
                                        id={`featured-${vendor.id}`}
                                        checked={vendor.featured}
                                        onCheckedChange={(checked) => handleFeaturedChange(vendor.id, checked)}
                                    />
                                    <Label htmlFor={`featured-${vendor.id}`} className="sr-only">
                                        Featured
                                    </Label>
                                </div>
                            </TableCell>
                            <TableCell className="text-right">
                                <Button asChild variant="outline" size="sm">
                                    <Link href={`/admin/vendors/${vendor.id}/edit`}>Edit Full Profile</Link>
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-muted/40">
        <main className="flex-1 p-4 sm:px-6 sm:py-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-headline text-4xl md:text-5xl font-bold">
                Vendor Rank Management
              </h1>
              <p className="text-muted-foreground mt-2">Prioritize vendors based on their listing type.</p>
              <div className="mt-4">
                  <Button variant="outline" asChild>
                    <Link href="/admin/dashboard">Back to Dashboard</Link>
                  </Button>
                </div>
            </div>
             {hasChanges && (
                <Button onClick={handleSaveChanges} size="lg">
                    <Save className="mr-2 h-4 w-4" /> Save All Changes
                </Button>
             )}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Ranking Panel</CardTitle>
              <CardDescription>Drag and drop to re-order, change listing types, and set manual ranks. Ranks auto-adjust to maintain sequence.</CardDescription>
              <div className="pt-4">
                 <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-[280px]">
                        <SelectValue placeholder="Select a category to filter" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {vendorCategories.filter(cat => !cat.hidden).map(cat => (
                            <SelectItem key={cat.slug} value={cat.name}>{cat.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
                {isVendorsLoading ? (
                    <div className="space-y-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-20 w-full" />
                        <Skeleton className="h-20 w-full" />
                    </div>
                ) : (
                    <Tabs defaultValue="sponsored" className="w-full">
                        <TabsList>
                            <TabsTrigger value="sponsored">Sponsored ({vendorsByTier('Sponsored').length})</TabsTrigger>
                            <TabsTrigger value="premium">Premium ({vendorsByTier('Premium').length})</TabsTrigger>
                            <TabsTrigger value="free">Free ({vendorsByTier('Free').length})</TabsTrigger>
                        </TabsList>
                        <TabsContent value="sponsored" className="pt-4">
                            {renderTierTable('Sponsored')}
                        </TabsContent>
                        <TabsContent value="premium" className="pt-4">
                           {renderTierTable('Premium')}
                        </TabsContent>
                        <TabsContent value="free" className="pt-4">
                            {renderTierTable('Free')}
                        </TabsContent>
                    </Tabs>
                )}
            </CardContent>
          </Card>
        </main>
      </div>
    </>
  );
}
