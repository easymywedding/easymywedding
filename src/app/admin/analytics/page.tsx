
'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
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
import { Skeleton } from '@/components/ui/skeleton';
import type { Vendor } from '@/lib/types';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';

export default function AnalyticsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const vendorsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'vendors') : null),
    [firestore]
  );
  
  const { data: vendors, isLoading: isVendorsLoading } = useCollection<Vendor>(vendorsQuery);

  if (!isUserLoading && !user) {
    router.push('/login?redirect=/admin/analytics');
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <main className="flex-1 p-4 sm:px-6 sm:py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-headline text-4xl md:text-5xl font-bold flex items-center gap-4">
              <TrendingUp className="w-10 h-10" />
              Vendor Analytics
            </h1>
            <p className="text-muted-foreground mt-2">Track page view metrics for all vendors.</p>
            <div className="mt-4">
              <Button variant="outline" asChild>
                <Link href="/admin/dashboard">Back to Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Vendor Page Views</CardTitle>
            <CardDescription>
              This table displays the total number of page views for each vendor's profile.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vendor Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Unique Visitors</TableHead>
                    <TableHead className="text-right">Total Page Views</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isUserLoading || isVendorsLoading ? (
                    [...Array(5)].map((_, i) => (
                      <TableRow key={i}>
                        <TableCell colSpan={4}><Skeleton className="h-8 w-full" /></TableCell>
                      </TableRow>
                    ))
                  ) : vendors && vendors.length > 0 ? (
                    vendors
                      .sort((a, b) => (b.pageViews || 0) - (a.pageViews || 0))
                      .map((vendor) => (
                        <TableRow key={vendor.id}>
                          <TableCell className="font-medium">{vendor.businessName}</TableCell>
                          <TableCell>{vendor.category}</TableCell>
                          <TableCell className="text-right font-semibold">{vendor.uniqueVisitors || 0}</TableCell>
                          <TableCell className="text-right font-semibold">{vendor.pageViews || 0}</TableCell>
                        </TableRow>
                      ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="h-24 text-center">
                        No vendors found.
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
