'use client';
import { useUser, useDoc, useMemoFirebase, useFirestore } from '@/firebase';
import { doc, collection, query, where, getDocs } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { vendors as allVendors } from '@/lib/data';
import type { Vendor } from '@/lib/types';
import { VendorCard } from '@/components/vendor-card';
import { Heart } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function FavoritesPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const [favoriteVendors, setFavoriteVendors] = useState<Vendor[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [firestore, user]
  );
  const { data: userData } = useDoc<{ favoriteVendorIds?: string[] }>(userDocRef);

  useEffect(() => {
    if (isUserLoading) return;
    if (!user) {
        setIsLoading(false);
        return;
    }
    
    const fetchFavoriteVendors = async () => {
      if (userData && userData.favoriteVendorIds && userData.favoriteVendorIds.length > 0) {
        const favoriteVendorsData = allVendors.filter(vendor => userData.favoriteVendorIds?.includes(vendor.id));
        setFavoriteVendors(favoriteVendorsData);
      } else {
        setFavoriteVendors([]);
      }
      setIsLoading(false);
    };

    fetchFavoriteVendors();
  }, [userData, user, isUserLoading]);

  if (isLoading || isUserLoading) {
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
          Here are the vendors you've saved for your special day.
        </p>
      </div>

      {favoriteVendors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {favoriteVendors.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg flex flex-col items-center">
          <Heart className="w-16 h-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-semibold text-muted-foreground">
            Your favorites list is empty.
          </h2>
          <p className="mt-2 text-muted-foreground">
            Start browsing and add vendors to see them here.
          </p>
        </div>
      )}
    </div>
  );
}
