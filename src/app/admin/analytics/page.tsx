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

type VendorWithAnalytics = Vendor & {
    pageViews: {
        daily: number;
        weekly: number;
        monthly: number;
        yearly: number;
        total: number;
    }
}

export default function AnalyticsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const vendorsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'vendors') : null),
    [firestore]
  );
  
  const { data: vendors, isLoading: isVendorsLoading } = useCollection<Vendor>(vendorsQuery);
  
  const vendorsWithAnalytics = useMemo((): VendorWithAnalytics[] => {
    if (!vendors) return [];
    return vendors.map(vendor => {
        // Generate mock data. Use vendor ID for pseudo-randomness
        const idHash = vendor.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const daily = (idHash % 10) + 1;
        const weekly = daily * (5 + (idHash % 3));
        const monthly = weekly * (3 + (idHash % 2));
        const yearly = monthly * (10 + (idHash % 3));
        const total = yearly + (idHash % 1000);
        
        return {
            ...vendor,
            pageViews: { daily, weekly, monthly, yearly, total }
        };
    }).sort((a,b) => b.pageViews.total - a.pageViews.total);
  }, [vendors]);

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
              This table displays simulated page view data for each vendor across different timeframes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vendor Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Daily</TableHead>
                    <TableHead className="text-right">Weekly</TableHead>
                    <TableHead className="text-right">Monthly</TableHead>
                    <TableHead className="text-right">Yearly</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isUserLoading || isVendorsLoading ? (
                    [...Array(5)].map((_, i) => (
                      <TableRow key={i}>
                        <TableCell colSpan={7}><Skeleton className="h-8 w-full" /></TableCell>
                      </TableRow>
                    ))
                  ) : vendorsWithAnalytics.length > 0 ? (
                    vendorsWithAnalytics.map((vendor) => (
                      <TableRow key={vendor.id}>
                        <TableCell className="font-medium">{vendor.businessName}</TableCell>
                        <TableCell>{vendor.category}</TableCell>
                        <TableCell className="text-right">{vendor.pageViews.daily}</TableCell>
                        <TableCell className="text-right">{vendor.pageViews.weekly}</TableCell>
                        <TableCell className="text-right">{vendor.pageViews.monthly}</TableCell>
                        <TableCell className="text-right">{vendor.pageViews.yearly}</TableCell>
                        <TableCell className="text-right font-semibold">{vendor.pageViews.total}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={7} className="h-24 text-center">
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
