
'use client';

import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { collection, doc, query, where } from 'firebase/firestore';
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
import type { Vendor, DailyAnalytics } from '@/lib/types';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Eye, TrendingUp, Users } from 'lucide-react';
import { format, startOfMonth } from 'date-fns';

export default function AnalyticsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const vendorsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'vendors') : null),
    [firestore]
  );
  
  const { data: vendors, isLoading: isVendorsLoading } = useCollection<Vendor>(vendorsQuery);

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);
  
  const dailyAnalyticsDocRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'dailyAnalytics', todayStr) : null),
    [firestore, todayStr]
  );
  
  const { data: todayAnalytics, isLoading: isTodayLoading } = useDoc<DailyAnalytics>(dailyAnalyticsDocRef);

  const monthPrefix = useMemo(() => format(new Date(), 'yyyy-MM'), []);

  const monthlyAnalyticsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'dailyAnalytics'), 
      where(documentId(), '>=', `${monthPrefix}-01`),
      where(documentId(), '<=', `${monthPrefix}-31`)
    );
  }, [firestore, monthPrefix]);
  
  const { data: monthAnalyticsDocs, isLoading: isMonthLoading } = useCollection<DailyAnalytics>(monthlyAnalyticsQuery);

  const monthTotalVisitors = useMemo(() => {
    return monthAnalyticsDocs?.reduce((sum, doc) => sum + doc.uniqueVisitors, 0) || 0;
  }, [monthAnalyticsDocs]);

  const analyticsSummary = useMemo(() => {
    if (!vendors) {
      return { totalVendors: 0, totalPageViews: 0, totalUniqueVisitors: 0 };
    }
    const totalPageViews = vendors.reduce((sum, vendor) => sum + (vendor.pageViews || 0), 0);
    const totalUniqueVisitors = vendors.reduce((sum, vendor) => sum + (vendor.uniqueVisitors || 0), 0);
    return {
      totalVendors: vendors.length,
      totalPageViews,
      totalUniqueVisitors,
    };
  }, [vendors]);

  if (!isUserLoading && !user) {
    router.push('/login?redirect=/admin/analytics');
  }

  const isLoading = isUserLoading || isVendorsLoading || isTodayLoading || isMonthLoading;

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

        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4 mb-8">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    Today's Visitors
                </CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                {isLoading ? <Skeleton className="h-8 w-1/2" /> : <div className="text-2xl font-bold">{todayAnalytics?.uniqueVisitors || 0}</div>}
                <p className="text-xs text-muted-foreground">
                    Unique site visitors today
                </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    This Month's Visitors
                </CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                {isLoading ? <Skeleton className="h-8 w-1/2" /> : <div className="text-2xl font-bold">{monthTotalVisitors}</div>}
                <p className="text-xs text-muted-foreground">
                    Unique site visitors this month
                </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Profile Views</CardTitle>
                <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                {isLoading ? <Skeleton className="h-8 w-1/2" /> : <div className="text-2xl font-bold">{analyticsSummary.totalPageViews}</div>}
                <p className="text-xs text-muted-foreground">
                    Sum of all vendor profile views
                </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Unique Views</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                {isLoading ? <Skeleton className="h-8 w-1/2" /> : <div className="text-2xl font-bold">{analyticsSummary.totalUniqueVisitors}</div>}
                <p className="text-xs text-muted-foreground">
                    Sum of all unique vendor views
                </p>
                </CardContent>
            </Card>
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
                  {isLoading ? (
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

    