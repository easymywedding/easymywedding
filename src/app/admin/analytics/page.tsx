'use client'

import { useFirestore, useMemoFirebase, useCollection } from '@/firebase';
import type { Vendor, VendorView } from '@/lib/types';
import { collection, query, where, orderBy, limit } from 'firebase/firestore';
import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear, format, eachDayOfInterval, eachWeekOfInterval, eachMonthOfInterval } from 'date-fns';
import Link from 'next/link';
import { BarChart2, Users, Eye, ArrowDownUp } from 'lucide-react';
import { vendorCategories } from '@/lib/data';

export default function AdminAnalyticsPage() {
  const firestore = useFirestore();
  const [timeFilter, setTimeFilter] = useState('monthly');
  const [sortConfig, setSortConfig] = useState<{ key: keyof VendorAnalytics, direction: 'asc' | 'desc' }>({ key: 'totalViews', direction: 'desc' });

  const vendorViewsQuery = useMemoFirebase(() => {
    return collection(firestore, 'vendor_views');
  }, [firestore]);

  const vendorsQuery = useMemoFirebase(() => {
    return collection(firestore, 'vendors');
  }, [firestore]);

  const { data: allViews, isLoading: viewsLoading } = useCollection<VendorView>(vendorViewsQuery);
  const { data: allVendors, isLoading: vendorsLoading } = useCollection<Vendor>(vendorsQuery);

  const { filteredViews, timeRange, timeUnit } = useMemo(() => {
    if (!allViews) return { filteredViews: [], timeRange: { start: new Date(), end: new Date() }, timeUnit: 'day' };

    const now = new Date();
    let start: Date, end: Date;
    let unit: 'day' | 'week' | 'month' = 'day';

    switch (timeFilter) {
      case 'daily':
        start = startOfDay(now);
        end = endOfDay(now);
        unit = 'day';
        break;
      case 'weekly':
        start = startOfWeek(now);
        end = endOfWeek(now);
        unit = 'day';
        break;
      case 'monthly':
        start = startOfMonth(now);
        end = endOfMonth(now);
        unit = 'week';
        break;
      case 'yearly':
        start = startOfYear(now);
        end = endOfYear(now);
        unit = 'month';
        break;
      default:
        start = startOfMonth(now);
        end = endOfMonth(now);
        unit = 'week';
    }

    const filtered = allViews.filter(view => {
      const viewDate = new Date(view.date);
      return viewDate >= start && viewDate <= end;
    });

    return { filteredViews: filtered, timeRange: { start, end }, timeUnit: unit };
  }, [allViews, timeFilter]);

  const totalVisitors = filteredViews.length;
  const todayVisitors = allViews?.filter(v => v.date === format(new Date(), 'yyyy-MM-dd')).length || 0;
  
  type VendorAnalytics = { vendorId: string; vendorName: string; totalViews: number; periodViews: number };

  const vendorWiseVisitors: VendorAnalytics[] = useMemo(() => {
    if (!allVendors) return [];
    
    const vendorMap = new Map(allVendors.map(v => [v.id, v.businessName]));
    const periodViewCounts = filteredViews.reduce((acc, view) => {
      acc[view.vendorId] = (acc[view.vendorId] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const totalViewCounts = allViews?.reduce((acc, view) => {
      acc[view.vendorId] = (acc[view.vendorId] || 0) + 1;
      return acc;
    }, {} as Record<string, number>) || {};

    let analytics = allVendors.map(vendor => ({
      vendorId: vendor.id,
      vendorName: vendor.businessName,
      totalViews: totalViewCounts[vendor.id] || 0,
      periodViews: periodViewCounts[vendor.id] || 0,
    }));
    
    analytics.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        if (sortConfig.direction === 'asc') {
            return aVal - bVal;
        } else {
            return bVal - aVal;
        }
    });

    return analytics;
  }, [allVendors, allViews, filteredViews, sortConfig]);

  const trendData = useMemo(() => {
    const { start, end } = timeRange;
    let interval;
    let formatStr: string;

    if (timeUnit === 'day') {
        interval = eachDayOfInterval({ start, end });
        formatStr = 'EEE'; // Mon, Tue
    } else if (timeUnit === 'week') {
        interval = eachWeekOfInterval({ start, end });
        formatStr = 'MMM d';
    } else { // month
        interval = eachMonthOfInterval({ start, end });
        formatStr = 'MMM';
    }
    
    return interval.map(date => {
        const name = format(date, formatStr);
        const views = filteredViews.filter(v => {
             const viewDate = new Date(v.date);
             if (timeUnit === 'day') return format(viewDate, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd');
             if (timeUnit === 'week') return format(viewDate, 'I') === format(date, 'I');
             if (timeUnit === 'month') return viewDate.getMonth() === date.getMonth();
             return false;
        }).length;
        return { name, views };
    });
  }, [filteredViews, timeRange, timeUnit]);
  
  const categoryData = useMemo(() => {
    const categoryCounts = filteredViews.reduce((acc, view) => {
      const category = view.category || 'Uncategorized';
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(categoryCounts).map(([name, value]) => ({ name, value }));
  }, [filteredViews]);
  
  const topVendors = vendorWiseVisitors.slice(0, 10);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  const handleSort = (key: keyof VendorAnalytics) => {
    setSortConfig(prev => ({
        key,
        direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc'
    }));
  };

  const isLoading = viewsLoading || vendorsLoading;

  return (
    <div className="container py-12 md:py-16">
      <div className="mb-8">
        <Button variant="outline" asChild>
          <Link href="/admin/dashboard">Back to Dashboard</Link>
        </Button>
      </div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold flex items-center gap-4">
            <BarChart2 className="w-10 h-10" />
            Vendor Analytics
          </h1>
          <p className="text-muted-foreground mt-2">Insights into your platform's visitor traffic.</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeFilter} onValueChange={setTimeFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by time" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Today</SelectItem>
              <SelectItem value="weekly">This Week</SelectItem>
              <SelectItem value="monthly">This Month</SelectItem>
              <SelectItem value="yearly">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Total Visitors ({timeFilter})</CardTitle><Users /></CardHeader><CardContent><div className="text-2xl font-bold">{totalVisitors}</div></CardContent></Card>
        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Today's Visitors</CardTitle><Eye /></CardHeader><CardContent><div className="text-2xl font-bold">{todayVisitors}</div></CardContent></Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        <Card>
          <CardHeader><CardTitle>Visitor Trends</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                <Legend />
                <Line type="monotone" dataKey="views" stroke="hsl(var(--chart-1))" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Visitors by Category</CardTitle></CardHeader>
          <CardContent>
             <ResponsiveContainer width="100%" height={300}>
               <PieChart>
                  <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                    {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                  <Legend />
                </PieChart>
             </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      
       <Card className="mb-8">
        <CardHeader><CardTitle>Top 10 Vendors ({timeFilter})</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topVendors} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="vendorName" width={150} tick={{fontSize: 12}}/>
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
              <Legend />
              <Bar dataKey="periodViews" name="Views this period" fill="hsl(var(--chart-2))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Vendor-wise Visitor Counts</CardTitle></CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vendor</TableHead>
                  <TableHead className="cursor-pointer" onClick={() => handleSort('periodViews')}>
                    <div className="flex items-center gap-1">Views ({timeFilter}) <ArrowDownUp className="h-4 w-4" /></div>
                  </TableHead>
                  <TableHead className="cursor-pointer" onClick={() => handleSort('totalViews')}>
                    <div className="flex items-center gap-1">Total Views <ArrowDownUp className="h-4 w-4" /></div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow><TableCell colSpan={3} className="text-center h-24">Loading data...</TableCell></TableRow>
                ) : vendorWiseVisitors.map(v => (
                  <TableRow key={v.vendorId}>
                    <TableCell>{v.vendorName}</TableCell>
                    <TableCell>{v.periodViews}</TableCell>
                    <TableCell>{v.totalViews}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
