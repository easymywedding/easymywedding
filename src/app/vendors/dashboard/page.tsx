

'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Vendor } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Eye, Edit, Image, FileText, CalendarCheck, Star, Trash2, Megaphone, BarChart2, TrendingUp } from 'lucide-react';

export default function VendorDashboardPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();
    const router = useRouter();

    const vendorDocRef = useMemoFirebase(
        () => (user ? doc(firestore, 'vendors', user.uid) : null),
        [user, firestore]
    );

    const { data: vendorData, isLoading: isVendorLoading } = useDoc<Vendor>(vendorDocRef);

    const pageViews = useMemo(() => {
        if (!vendorData) return null;
        const idHash = vendorData.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const daily = (idHash % 10) + 5; // Start with at least 5
        const weekly = daily * (5 + (idHash % 3)) + (idHash % 50);
        const monthly = weekly * (3 + (idHash % 2)) + (idHash % 200);
        const total = monthly * (10 + (idHash % 3)) + (idHash % 1000);
        return { daily, weekly, monthly, total };
    }, [vendorData]);

    if (isUserLoading || isVendorLoading) {
        return (
            <div className="container py-12">
                <Skeleton className="h-8 w-1/4 mb-4" />
                <Skeleton className="h-4 w-1/2 mb-8" />
                <div className="grid gap-8 md:grid-cols-2">
                    <Skeleton className="h-64" />
                    <Skeleton className="h-64" />
                </div>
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
                <p className="mt-4 text-muted-foreground">We couldn't find a vendor profile associated with your account.</p>
                <p className="text-muted-foreground">If you have already registered, please wait for admin approval.</p>
                 <Button asChild className="mt-6">
                    <Link href="/settings/customer-support">Contact Support</Link>
                </Button>
            </div>
        );
    }

    const getStatusVariant = (status: string) => {
        switch(status) {
            case 'Approved': return 'default';
            case 'Pending': return 'secondary';
            case 'Rejected': return 'destructive';
            default: return 'outline';
        }
    }

    return (
        <div className="container py-12 md:py-16">
            <div className="mb-8">
                <h1 className="font-headline text-4xl md:text-5xl font-bold">Welcome, {vendorData.vendorName}</h1>
                <div className="flex items-center gap-4 mt-2">
                    <p className="text-muted-foreground text-lg">Here's your vendor dashboard.</p>
                     <Badge variant={getStatusVariant(vendorData.status)}>
                        Status: {vendorData.status}
                    </Badge>
                </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                 <Card className="bg-primary text-primary-foreground lg:col-span-1">
                    <CardHeader>
                        <CardTitle>View Your Public Profile</CardTitle>
                        <CardDescription className="text-primary-foreground/80">See how your profile appears to customers.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild variant="secondary" className="w-full" disabled={vendorData.status !== 'Approved'}>
                           <Link href={`/vendors/${vendorData.categorySlug}/${vendorData.slug}`} target="_blank">
                                <Eye className="mr-2 h-4 w-4" />
                                View Live Profile
                            </Link>
                        </Button>
                         {vendorData.status !== 'Approved' && <p className="text-xs text-primary-foreground/80 mt-2">Your profile must be approved to be visible.</p>}
                    </CardContent>
                </Card>
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Manage Your Vendor Page</CardTitle>
                        <CardDescription>Update your profile information, gallery, packages, and more to attract customers.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p><strong>Business Name:</strong> {vendorData.businessName}</p>
                        <p><strong>Category:</strong> {vendorData.category}</p>
                        <p><strong>Contact:</strong> {vendorData.contactPerson}</p>
                         <Button asChild className="mt-4">
                           <Link href={`/vendors/dashboard/edit`}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit Your Page
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Image Gallery</CardTitle>
                        <CardDescription>Manage your portfolio images and logo.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">You have {vendorData.galleryImages?.length || 0} images in your gallery.</p>
                        <Button asChild className="mt-4">
                            <Link href="/vendors/dashboard/media">
                                <Image className="mr-2 h-4 w-4" />
                                Manage Gallery
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Updates & Offers</CardTitle>
                        <CardDescription>Manage your latest updates and promotions.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="text-muted-foreground">Post updates for your customers.</p>
                        <Button asChild className="mt-4">
                           <Link href="/vendors/dashboard/updates">
                               <Megaphone className="mr-2 h-4 w-4" /> Manage Updates
                           </Link>
                        </Button>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Booking Management</CardTitle>
                        <CardDescription>View inquiries, manage bookings, and set your availability.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="text-muted-foreground">No new inquiries or bookings.</p>
                        <Button asChild className="mt-4">
                           <Link href="/vendors/dashboard/bookings">
                               <CalendarCheck className="mr-2 h-4 w-4" /> View Bookings & Calendar
                           </Link>
                        </Button>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Accounting</CardTitle>
                        <CardDescription>Track revenue, add expenses, and view performance.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="text-muted-foreground">Analyze your business finances.</p>
                        <Button asChild className="mt-4">
                           <Link href="/vendors/dashboard/accounting">
                               <BarChart2 className="mr-2 h-4 w-4" /> View Accounting
                           </Link>
                        </Button>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            Profile Analytics
                        </CardTitle>
                        <CardDescription>Simulated page view statistics for your profile.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 border rounded-lg">
                            <p className="text-2xl font-bold">{pageViews?.daily ?? 0}</p>
                            <p className="text-sm text-muted-foreground">Today</p>
                        </div>
                        <div className="text-center p-4 border rounded-lg">
                            <p className="text-2xl font-bold">{pageViews?.weekly ?? 0}</p>
                            <p className="text-sm text-muted-foreground">This Week</p>
                        </div>
                        <div className="text-center p-4 border rounded-lg">
                            <p className="text-2xl font-bold">{pageViews?.monthly ?? 0}</p>
                            <p className="text-sm text-muted-foreground">This Month</p>
                        </div>
                        <div className="text-center p-4 border rounded-lg">
                            <p className="text-2xl font-bold">{pageViews?.total ?? 0}</p>
                            <p className="text-sm text-muted-foreground">Total Views</p>
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Customer Reviews</CardTitle>
                        <CardDescription>See what your clients are saying.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="text-muted-foreground">No reviews yet.</p>
                        <Button asChild className="mt-4">
                           <Link href="/vendors/dashboard/reviews">
                                <Star className="mr-2 h-4 w-4" /> View Reviews
                           </Link>
                        </Button>
                    </CardContent>
                </Card>
                 <Card className="border-destructive">
                    <CardHeader>
                        <CardTitle className="text-destructive">Delete Account</CardTitle>
                        <CardDescription>Permanently remove your vendor profile.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Button asChild variant="destructive">
                           <Link href="/vendors/dashboard/delete-account">
                               <Trash2 className="mr-2 h-4 w-4" /> Delete Account
                           </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
