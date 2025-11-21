
'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Star, ShieldOff } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { Vendor, Review } from '@/lib/types';
import Link from 'next/link';

export default function VendorReviewsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const vendorDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'vendors', user.uid) : null),
    [user, firestore]
  );

  const { data: vendorData, isLoading: isVendorLoading } = useDoc<Vendor>(vendorDocRef);

  const approvedReviews = useMemo(() => {
    return vendorData?.reviewsData?.filter(review => review.status === 'approved') || [];
  }, [vendorData]);

  if (isUserLoading || isVendorLoading) {
    return (
      <div className="container py-12 md:py-16">
        <Skeleton className="h-10 w-1/3 mb-4" />
        <Skeleton className="h-6 w-1/2 mb-8" />
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }

  if (!user) {
    router.push('/vendor-login');
    return null;
  }
  
  if (!vendorData) {
     return (
        <div className="container py-16 text-center">
            <h1 className="font-headline text-3xl font-bold">Profile Not Found</h1>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <main className="flex-1 p-4 sm:px-6 sm:py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-headline text-4xl md:text-5xl font-bold">
              Your Customer Reviews
            </h1>
            <p className="text-muted-foreground mt-2">Here's what your clients are saying about you.</p>
            <div className="mt-4">
              <Button variant="outline" asChild>
                <Link href="/vendors/dashboard">Back to Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Published Reviews</CardTitle>
            <CardDescription>
              This page shows all your customer reviews that have been approved and are visible on your public profile.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Review</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {approvedReviews.length > 0 ? (
                    approvedReviews.map((review) => (
                      <TableRow key={review.id}>
                        <TableCell className="font-medium">{review.name}</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                              />
                            ))}
                          </div>
                        </TableCell>
                        <TableCell className="max-w-md truncate">{review.review}</TableCell>
                        <TableCell>{new Date(review.date).toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="h-48 text-center">
                        <div className="flex flex-col items-center gap-4">
                            <ShieldOff className="h-12 w-12 text-muted-foreground" />
                            <h3 className="font-semibold text-lg">No reviews yet.</h3>
                            <p className="text-muted-foreground">Approved customer reviews will appear here.</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
