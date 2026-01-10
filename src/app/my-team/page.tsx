
'use client';
import { useUser, useDoc, useMemoFirebase, useFirestore, useCollection } from '@/firebase';
import { doc, collection, query, where, documentId } from 'firebase/firestore';
import { useEffect, useState, useMemo } from 'react';
import type { Vendor, UserProfile } from '@/lib/types';
import { VendorCard } from '@/components/vendor-card';
import { HeartHandshake } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

type GroupedVendors = {
  [category: string]: Vendor[];
};

export default function MyTeamPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const [bookedVendors, setBookedVendors] = useState<Vendor[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [firestore, user]
  );
  const { data: userData, isLoading: isUserDataLoading } = useDoc<UserProfile>(userDocRef);

  const bookedVendorIds = useMemo(() => {
    return userData?.favoriteVendors?.filter(fav => fav.status === 'Booked').map(fav => fav.vendorId) || [];
  }, [userData]);

  const vendorsQuery = useMemoFirebase(() => {
    if (!firestore || bookedVendorIds.length === 0) return null;
    return query(collection(firestore, 'vendors'), where(documentId(), 'in', bookedVendorIds));
  }, [firestore, bookedVendorIds]);

  const { data: fetchedVendors, isLoading: areVendorsLoading } = useCollection<Vendor>(vendorsQuery);

  useEffect(() => {
    const allLoading = isUserLoading || isUserDataLoading || areVendorsLoading;
    setIsLoading(allLoading);

    if (!allLoading && fetchedVendors) {
        setBookedVendors(fetchedVendors);
    } else if (!allLoading) {
        setBookedVendors([]);
    }
  }, [isUserLoading, isUserDataLoading, areVendorsLoading, fetchedVendors]);

  const groupedVendors = useMemo(() => {
    return bookedVendors.reduce<GroupedVendors>((acc, vendor) => {
      const category = vendor.service || 'Uncategorized';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(vendor);
      return acc;
    }, {});
  }, [bookedVendors]);

  const renderVendorGrid = (grouped: GroupedVendors, emptyMessage: string, icon: React.ReactNode) => {
    const categories = Object.keys(grouped);
    if (categories.length === 0) {
      return (
        <div className="text-center py-16 border-2 border-dashed rounded-lg flex flex-col items-center col-span-full">
          {icon}
          <h2 className="text-2xl font-semibold text-muted-foreground mt-4">{emptyMessage}</h2>
          <p className="mt-2 text-muted-foreground">Go to your <Link href="/favorites" className="text-primary hover:underline">Favorites</Link> and mark vendors as 'Booked' to see them here.</p>
          <Button asChild className="mt-6">
            <Link href="/vendors">Browse More Vendors</Link>
          </Button>
        </div>
      );
    }
    return categories.map(category => (
      <div key={category} className='col-span-full'>
        <h2 className='font-headline text-2xl font-bold mb-4 pb-2 border-b-2 border-primary'>{category}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {grouped[category].map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
      </div>
    ));
  };

  if (isLoading) {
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
        <h1 className="font-headline text-4xl font-bold">Please Login</h1>
        <p className="text-muted-foreground mt-4">
          Login to see your final wedding team.
        </p>
        <Button asChild className="mt-6">
          <Link href="/login?redirect=/my-team">Login</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12 md:py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          My Wedding Team
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Here are the vendors you've officially booked for your big day.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-y-12">
        {renderVendorGrid(
            groupedVendors,
            "Your team is not yet assembled.",
            <HeartHandshake className="w-16 h-16 text-muted-foreground" />
        )}
      </div>
    </div>
  );
}
