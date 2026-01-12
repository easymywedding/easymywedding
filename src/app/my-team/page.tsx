
'use client';
import { useUser, useDoc, useMemoFirebase, useFirestore, useCollection } from '@/firebase';
import { doc, collection, query, where, documentId, setDoc, runTransaction } from 'firebase/firestore';
import { useMemo, useState, useCallback } from 'react';
import type { Vendor, BookingRequest, UserProfile, BudgetCategory, BudgetItem } from '@/lib/types';
import { HeartHandshake, Hourglass, XCircle, Wallet, Download, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import ImageWithFallback from '@/components/image-with-fallback';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { VendorCard } from '@/components/vendor-card';

type GroupedVendors = {
  [key: string]: Vendor[];
};

export default function MyTeamPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const requestsQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
      collection(firestore, 'bookingRequests'), 
      where('customerId', '==', user.uid)
    );
  }, [user, firestore]);

  const { data: bookingRequests, isLoading: areRequestsLoading } = useCollection<BookingRequest>(requestsQuery);
  const userDocRef = useMemoFirebase(() => (user ? doc(firestore, 'users', user.uid) : null), [user, firestore]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc<UserProfile>(userDocRef);

  const confirmedRequests = useMemo(() => bookingRequests?.filter(req => req.status === 'confirmed') || [], [bookingRequests]);
  const pendingRequests = useMemo(() => bookingRequests?.filter(req => req.status === 'pending') || [], [bookingRequests]);
  const rejectedRequests = useMemo(() => bookingRequests?.filter(req => req.status === 'rejected') || [], [bookingRequests]);
  
  const allVendorIds = useMemo(() => {
    if (!bookingRequests) return [];
    const ids = bookingRequests.map(req => req.vendorId);
    return [...new Set(ids)]; // Get unique IDs
  }, [bookingRequests]);

  const vendorsQuery = useMemoFirebase(() => {
    if (!firestore || allVendorIds.length === 0) return null;
    return query(collection(firestore, 'vendors'), where(documentId(), 'in', allVendorIds));
  }, [firestore, allVendorIds]);

  const { data: vendors, isLoading: areVendorsLoading } = useCollection<Vendor>(vendorsQuery);

  const vendorsMap = useMemo(() => {
      if (!vendors) return new Map();
      return new Map(vendors.map(vendor => [vendor.id, vendor]));
  }, [vendors]);

  const confirmedVendors = useMemo(() => {
    if (!confirmedRequests || !vendorsMap) return [];
    return confirmedRequests
      .map(req => ({ request: req, vendor: vendorsMap.get(req.vendorId) }))
      .filter((item): item is { request: BookingRequest; vendor: Vendor } => !!item.vendor);
  }, [confirmedRequests, vendorsMap]);

  const pendingVendors = useMemo(() => {
    if (!pendingRequests || !vendorsMap) return [];
    return pendingRequests
        .map(req => vendorsMap.get(req.vendorId))
        .filter((v): v is Vendor => !!v);
  }, [pendingRequests, vendorsMap]);

  const rejectedVendors = useMemo(() => {
    if (!rejectedRequests || !vendorsMap) return [];
    return rejectedRequests
        .map(req => vendorsMap.get(req.vendorId))
        .filter((v): v is Vendor => !!v);
  }, [rejectedRequests, vendorsMap]);

  const isLoading = isUserLoading || isUserDataLoading || areRequestsLoading || (allVendorIds.length > 0 && areVendorsLoading);

  const handleSyncToBudget = useCallback(async () => {
    if (!userDocRef || !userData || confirmedVendors.length === 0) {
      toast({ title: 'Nothing to sync', description: 'You have no confirmed vendors with a set price.' });
      return;
    }

    try {
      await runTransaction(firestore, async (transaction) => {
        const userDoc = await transaction.get(userDocRef);
        if (!userDoc.exists()) {
          throw 'User document does not exist!';
        }

        const currentUserData = userDoc.data() as UserProfile;
        const newBudgetData = JSON.parse(JSON.stringify(currentUserData.budget || { totalBudget: 0, categories: [] }));
        let itemsSynced = 0;

        for (const { vendor, request } of confirmedVendors) {
          if (request.amount && request.amount > 0) {
            const categoryIndex = newBudgetData.categories.findIndex((c: BudgetCategory) => c.name === vendor.category);
            const budgetItem: BudgetItem = {
              id: `vendor_${vendor.id}`,
              name: vendor.businessName,
              cost: request.amount,
            };

            if (categoryIndex > -1) {
              const items = newBudgetData.categories[categoryIndex].items || [];
              const existingItemIndex = items.findIndex((item: BudgetItem) => item.id === budgetItem.id);
              if (existingItemIndex > -1) {
                items[existingItemIndex] = budgetItem;
              } else {
                items.push(budgetItem);
              }
              newBudgetData.categories[categoryIndex].items = items;
            } else {
              newBudgetData.categories.push({
                id: `cat_${vendor.category.toLowerCase().replace(/\s/g, '-')}_${Date.now()}`,
                name: vendor.category,
                items: [budgetItem]
              });
            }
            itemsSynced++;
          }
        }

        if (itemsSynced > 0) {
          transaction.set(userDocRef, { budget: newBudgetData }, { merge: true });
        } else {
          // No need to run transaction if there's nothing to update.
          throw 'NO_CHANGES';
        }
      });
      
      toast({ title: 'Budget Synced!', description: 'Your confirmed vendors have been added to your budget.' });
    } catch (error) {
      if (error !== 'NO_CHANGES') {
        console.error('Error syncing budget:', error);
        toast({ variant: 'destructive', title: 'Sync Failed', description: 'Could not update your budget.' });
      } else {
        toast({ title: 'Nothing to Sync', description: 'No new vendors with a set price to add to your budget.' });
      }
    }
  }, [userDocRef, userData, confirmedVendors, firestore, toast]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (isLoading) {
     return (
      <div className="container py-12 md:py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
            <Skeleton className="h-12 w-2/3 mx-auto" />
            <Skeleton className="h-6 w-full mt-4 mx-auto" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-card rounded-lg shadow-md animate-pulse">
              <Skeleton className="w-full h-56 rounded-t-lg" />
              <div className="p-6 space-y-3">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container py-12 md:py-16 text-center">
        <h1 className="font-headline text-4xl font-bold">Please Login</h1>
        <p className="text-muted-foreground mt-4">
          Login to see your wedding team and requests.
        </p>
        <Button asChild className="mt-6">
          <Link href="/login?redirect=/my-team">Login</Link>
        </Button>
      </div>
    );
  }

  const renderVendorGrid = (vendorList: Vendor[], emptyState: React.ReactNode) => {
    if (vendorList.length === 0) {
      return emptyState;
    }
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {vendorList.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    );
  };
  
  const EmptyState = ({ icon: Icon, title, description, buttonText, buttonHref }: { icon: React.ElementType, title: string, description: string, buttonText: string, buttonHref: string }) => (
    <div className="text-center py-16 border-2 border-dashed rounded-lg flex flex-col items-center col-span-full">
      <Icon className="w-16 h-16 text-muted-foreground" />
      <h2 className="text-2xl font-semibold text-muted-foreground mt-4">{title}</h2>
      <p className="mt-2 text-muted-foreground">{description}</p>
      <Button asChild className="mt-6">
        <Link href={buttonHref}>{buttonText}</Link>
      </Button>
    </div>
  );

  return (
    <div className="container py-12 md:py-16">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
        <div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold">
            My Wedding Team & Requests
          </h1>
          <p className="mt-2 text-muted-foreground text-lg">
            Track all your vendor requests and confirmed bookings in one place.
          </p>
        </div>
         <Button onClick={handleSyncToBudget}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Sync Confirmed Team to Budget
        </Button>
      </div>
      
      <Tabs defaultValue="confirmed" className="w-full mt-8">
        <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="confirmed">Confirmed ({confirmedVendors.length})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({pendingVendors.length})</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled ({rejectedRequests.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="confirmed">
            {confirmedVendors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {confirmedVendors.map(({ vendor, request }) => (
                      <Card key={vendor.id} className="flex flex-col">
                          <CardHeader className="flex-row gap-4 items-start p-4">
                              <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                                  <ImageWithFallback src={vendor.businessLogo?.url || ''} alt={vendor.businessName} fill className="object-cover" />
                              </div>
                              <div>
                                  <p className="text-sm text-muted-foreground">{vendor.category}</p>
                                  <CardTitle className="text-xl font-bold">{vendor.businessName}</CardTitle>
                              </div>
                          </CardHeader>
                           <CardContent className="p-4 pt-0 flex-grow">
                              <div className="text-sm space-y-2">
                                <div className="flex items-center gap-2">
                                    <Wallet className="h-4 w-4 text-muted-foreground"/>
                                    <span>Agreed Price: <span className="font-bold">{request.amount != null && request.amount > 0 ? formatCurrency(request.amount) : 'Not set'}</span></span>
                                </div>
                              </div>
                          </CardContent>
                          <CardFooter className="p-4">
                              <Button asChild className="w-full">
                                  <Link href={`/vendors/${vendor.categorySlug}/${vendor.id}`}>View Profile</Link>
                              </Button>
                          </CardFooter>
                      </Card>
                  ))}
              </div>
            ) : (
                <EmptyState 
                    icon={HeartHandshake} 
                    title="Your team is not yet assembled." 
                    description="Once a vendor confirms your booking, they will appear here." 
                    buttonText="Browse More Vendors"
                    buttonHref="/vendors"
                />
            )}
        </TabsContent>
        <TabsContent value="pending">
             {renderVendorGrid(pendingVendors, 
              <EmptyState 
                icon={Hourglass} 
                title="No Pending Requests" 
                description="When you request to book a vendor, your request will appear here." 
                buttonText="Find Vendors"
                buttonHref="/vendors"
              />
            )}
        </TabsContent>
        <TabsContent value="cancelled">
             {renderVendorGrid(rejectedVendors, 
              <EmptyState 
                icon={XCircle} 
                title="No Cancelled Requests" 
                description="Any requests that are rejected by vendors will be shown here." 
                buttonText="Browse Vendors"
                buttonHref="/vendors"
              />
            )}
        </TabsContent>
        </Tabs>
    </div>
  );
}
