
'use client';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { useState, useMemo } from 'react';
import type { VendorView } from '@/lib/types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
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
import { startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear, format, eachDayOfInterval, eachMonthOfInterval } from 'date-fns';
import Link from 'next/link';
import { Eye, Users } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function VendorAnalyticsPage() {
    const { user } = useUser();
    const firestore = useFirestore();
    const [timeFilter, setTimeFilter] = useState('monthly');

    const vendorViewsQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, 'vendor_views'), where('vendorId', '==', user.uid));
    }, [user, firestore]);

    const { data: views, isLoading } = useCollection<VendorView>(vendorViewsQuery);

    const { filteredViews, timeRange, timeUnit } = useMemo(() => {
        if (!views) return { filteredViews: [], timeRange: { start: new Date(), end: new Date() }, timeUnit: 'day' as 'day' | 'month' };

        const now = new Date();
        let start: Date, end: Date;
        let unit: 'day' | 'month' = 'day';

        switch (timeFilter) {
            case 'daily':
                start = startOfDay(now);
                end = endOfDay(now);
                break;
            case 'weekly':
                start = startOfWeek(now);
                end = endOfWeek(now);
                break;
            case 'monthly':
                start = startOfMonth(now);
                end = endOfMonth(now);
                break;
            case 'yearly':
                start = startOfYear(now);
                end = endOfYear(now);
                unit = 'month';
                break;
            default:
                start = startOfMonth(now);
                end = endOfMonth(now);
        }

        const filtered = views.filter(view => {
            const viewDate = new Date(view.date);
            return viewDate >= start && viewDate <= end;
        });

        return { filteredViews: filtered, timeRange: { start, end }, timeUnit: unit };
    }, [views, timeFilter]);
    
    const totalViews = filteredViews.length;
    const allTimeViews = views?.length || 0;
    
    const trendData = useMemo(() => {
        const { start, end } = timeRange;
        let interval;
        let formatStr: string;

        if (timeUnit === 'day') {
            interval = eachDayOfInterval({ start, end });
            formatStr = 'EEE, d'; // Mon, Tue
        } else { // month
            interval = eachMonthOfInterval({ start, end });
            formatStr = 'MMM';
        }
        
        return interval.map(date => {
            const name = format(date, formatStr);
            const dayViews = filteredViews.filter(v => format(new Date(v.date), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')).length;
            return { name, views: dayViews };
        });
    }, [filteredViews, timeRange, timeUnit]);
    
    if(isLoading) {
        return (
            <div className="container py-12 md:py-16">
                <Skeleton className="h-10 w-1/3 mb-8" />
                <div className="grid gap-4 md:grid-cols-2 mb-8">
                    <Skeleton className="h-24" />
                    <Skeleton className="h-24" />
                </div>
                <Skeleton className="h-80 w-full" />
            </div>
        )
    }

    return (
        <div className="container py-12 md:py-16">
            <div className="mb-8">
                <Button variant="outline" asChild>
                    <Link href="/vendors/dashboard">Back to Dashboard</Link>
                </Button>
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                <h1 className="font-headline text-4xl md:text-5xl font-bold flex items-center gap-4">
                    Your Profile Analytics
                </h1>
                <p className="text-muted-foreground mt-2">See how many visitors are checking out your profile.</p>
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

            <div className="grid gap-6 md:grid-cols-2 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Profile Visitors ({timeFilter})</CardTitle>
                        <Users />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold">{totalViews}</div></CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">All-Time Visitors</CardTitle>
                        <Eye />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold">{allTimeViews}</div></CardContent>
                </Card>
            </div>

            <Card className="mb-8">
                <CardHeader><CardTitle>Visitor Trends</CardTitle></CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={trendData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                            <Legend />
                            <Line type="monotone" dataKey="views" name="Profile Views" stroke="hsl(var(--chart-1))" />
                        </LineChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <Card>
                <CardHeader><CardTitle>Daily View Counts</CardTitle></CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead className="text-right">Views</TableHead>
                                </TableRow>
                            </TableHeader>
                             <TableBody>
                                {trendData.length > 0 ? (
                                    trendData.map(d => (
                                        <TableRow key={d.name}>
                                            <TableCell>{d.name}</TableCell>
                                            <TableCell className="text-right">{d.views}</TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow><TableCell colSpan={2} className="h-24 text-center">No views in this period.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
