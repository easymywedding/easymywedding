
'use client';
import { useUser, useDoc, useMemoFirebase, useFirestore, useCollection } from '@/firebase';
import { doc, updateDoc, arrayUnion, arrayRemove, setDoc, collection, query, where, documentId } from 'firebase/firestore';
import { useEffect, useState, useMemo } from 'react';
import type { Vendor, FavoriteVendor, UserProfile, FavoriteStatus } from '@/lib/types';
import { VendorCard } from '@/components/vendor-card';
import { Heart, Filter } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';


type GroupedVendors = {
  [category: string]: (Vendor & { status: FavoriteStatus })[];
};

function FavoriteVendorCard({ vendor, onStatusChange }: { vendor: Vendor & { status: FavoriteStatus }, onStatusChange: (vendorId: string, status: FavoriteStatus) => void }) {
  
  const getStatusColor = (status: FavoriteStatus) => {
    switch (status) {
      case 'Booked':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Contacted':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Favorited':
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  return (
    <div className='relative'>
      <VendorCard vendor={vendor} />
      <div className='absolute top-2 right-2 z-10'>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Badge className={cn('cursor-pointer hover:opacity-80', getStatusColor(vendor.status))}>
              {vendor.status}
            </Badge>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onSelect={() => onStatusChange(vendor.id, 'Favorited')}>Favorited</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => onStatusChange(vendor.id, 'Contacted')}>Contacted</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => onStatusChange(vendor.id, 'Booked')}>Booked</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export default function FavoritesPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const [favoriteVendors, setFavoriteVendors] = useState<(Vendor & { status: FavoriteStatus })[]>([]);
  
  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [firestore, user]
  );
  const { data: userData, isLoading: isUserDataLoading } = useDoc<UserProfile>(userDocRef);
  
  const favoriteVendorIds = useMemo(() => userData?.favoriteVendors?.map(fav => fav.vendorId) || [], [userData]);

  const vendorsQuery = useMemoFirebase(() => {
    if (!firestore || favoriteVendorIds.length === 0) return null;
    return query(collection(firestore, 'vendors'), where(documentId(), 'in', favoriteVendorIds));
  }, [firestore, favoriteVendorIds]);

  const { data: fetchedVendors, isLoading: areVendorsLoading } = useCollection<Vendor>(vendorsQuery);

  useEffect(() => {
    if (isUserLoading || isUserDataLoading || areVendorsLoading) return;
    
    if (userData && userData.favoriteVendors && fetchedVendors) {
        const favoriteVendorsData = userData.favoriteVendors.map(fav => {
            const vendor = fetchedVendors.find(v => v.id === fav.vendorId);
            return vendor ? { ...vendor, status: fav.status } : null;
        }).filter(v => v !== null) as (Vendor & { status: FavoriteStatus })[];
        setFavoriteVendors(favoriteVendorsData);
    } else {
        setFavoriteVendors([]);
    }

  }, [userData, fetchedVendors, isUserLoading, isUserDataLoading, areVendorsLoading]);
  
  const groupedAndFilteredVendors = (filter?: FavoriteStatus) => {
    const vendorsToGroup = filter ? favoriteVendors.filter(v => v.status === filter) : favoriteVendors;
    return vendorsToGroup.reduce<GroupedVendors>((acc, vendor) => {
      const category = vendor.service || 'Uncategorized';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(vendor);
      return acc;
    }, {});
  };

  const handleStatusChange = async (vendorId: string, status: FavoriteStatus) => {
    if (!userDocRef || !userData || !userData.favoriteVendors) return;

    const updatedFavorites = userData.favoriteVendors.map(fav => 
      fav.vendorId === vendorId ? { ...fav, status } : fav
    );

    await setDoc(userDocRef, { favoriteVendors: updatedFavorites }, { merge: true });
    // The useDoc hook will trigger a re-render with the updated data
  };
  
  const renderVendorGrid = (grouped: GroupedVendors) => {
    const categories = Object.keys(grouped);
    if (categories.length === 0) {
      return (
        <div className="text-center py-16 border-2 border-dashed rounded-lg flex flex-col items-center col-span-full">
            <Heart className="w-16 h-16 text-muted-foreground mb-4" />
            <h2 className="text-2xl font-semibold text-muted-foreground">No vendors match this filter.</h2>
            <p className="mt-2 text-muted-foreground">Try selecting another status or adding more vendors to your list.</p>
        </div>
      );
    }
    return categories.map(category => (
      <div key={category} className='col-span-full'>
        <h2 className='font-headline text-2xl font-bold mb-4 pb-2 border-b-2 border-primary'>{category}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {grouped[category].map((vendor) => (
            <FavoriteVendorCard key={vendor.id} vendor={vendor} onStatusChange={handleStatusChange} />
          ))}
        </div>
      </div>
    ));
  };


  if (areVendorsLoading || isUserLoading || isUserDataLoading) {
    return (
        <div className="container py-12 md:py-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="bg-card p-6 rounded-lg shadow-md animate-pulse">
                        <div className="w-full h-56 bg-muted rounded-t-lg"></div>
                        <div className="mt-4 space-y-2">
                            <div className="h-4 bg-muted rounded w-1/4"></div>
                            <div className="h-8 bg-muted rounded w-3/4"></div>
                            <div className="h-4 bg-muted rounded w-1/2"></div>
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
        <h1 className="font-headline text-4xl font-bold">Your favorite list is empty</h1>
        <p className="text-muted-foreground mt-4">
          Kindly login to add vendors to your favorite list.
        </p>
        <Button asChild className="mt-6">
            <Link href="/login">Login</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12 md:py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          Your Favorite Vendors
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Track and manage your shortlisted vendors for your special day.
        </p>
      </div>

      {favoriteVendors.length > 0 ? (
        <Tabs defaultValue="all" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="favorited">Favorited</TabsTrigger>
              <TabsTrigger value="contacted">Contacted</TabsTrigger>
              <TabsTrigger value="booked">Booked</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="all">
            <div className="grid grid-cols-1 gap-y-12">
              {renderVendorGrid(groupedAndFilteredVendors())}
            </div>
          </TabsContent>
          <TabsContent value="favorited">
             <div className="grid grid-cols-1 gap-y-12">
              {renderVendorGrid(groupedAndFilteredVendors('Favorited'))}
            </div>
          </TabsContent>
          <TabsContent value="contacted">
             <div className="grid grid-cols-1 gap-y-12">
              {renderVendorGrid(groupedAndFilteredVendors('Contacted'))}
            </div>
          </TabsContent>
          <TabsContent value="booked">
             <div className="grid grid-cols-1 gap-y-12">
              {renderVendorGrid(groupedAndFilteredVendors('Booked'))}
            </div>
          </TabsContent>
        </Tabs>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg flex flex-col items-center">
          <Heart className="w-16 h-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-semibold text-muted-foreground">
            Your favorites list is empty.
          </h2>
          <p className="mt-2 text-muted-foreground">
            Start browsing and add vendors to see them here.
          </p>
           <Button asChild className="mt-6">
                <Link href="/vendors">Browse Vendors</Link>
            </Button>
        </div>
      )}
    </div>
  );
}
