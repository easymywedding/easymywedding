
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
import { Eye, Edit, Image, FileText, CalendarCheck, Star, Trash2, Megaphone, BarChart2 } from 'lucide-react';

export default function VendorDashboardPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();
    const router = useRouter();

    const vendorDocRef = useMemoFirebase(
        () => (user ? doc(firestore, 'vendors', user.uid) : null),
        [user, firestore]
    );

    const { data: vendorData, isLoading: isVendorLoading } = useDoc<Vendor>(vendorDocRef);

    if (isUserLoading || isVendorLoading) {
        return (
            <div className="container py-8 pt-20">
                <Skeleton className="h-8 w-1/4 mb-4" />
                <Skeleton className="h-4 w-1/2 mb-6" />
                <div className="grid gap-4 md:grid-cols-2">
                    <Skeleton className="h-40" />
                    <Skeleton className="h-40" />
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
        <div className="container py-8 md:py-16 pt-20">
            <div className="mb-6">
                <h1 className="font-headline text-3xl md:text-5xl font-bold leading-tight">Welcome, {vendorData.vendorName}</h1>
                <div className="flex flex-wrap items-center gap-2 md:gap-4 mt-2">
                    <p className="text-muted-foreground text-sm md:text-lg">Your business dashboard.</p>
                     <Badge variant={getStatusVariant(vendorData.status)} className="text-[10px] md:text-xs">
                        Status: {vendorData.status}
                    </Badge>
                </div>
            </div>

            <div className="grid gap-4 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
                 <Card className="bg-primary text-primary-foreground shadow-sm">
                    <CardHeader className="p-4 md:p-6 pb-2">
                        <CardTitle className="text-lg md:text-xl">Public Profile</CardTitle>
                        <CardDescription className="text-primary-foreground/80 text-xs md:text-sm">See how your profile looks.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6 pt-0">
                        <Button asChild variant="secondary" className="w-full h-9 md:h-10 text-xs md:text-sm" disabled={vendorData.status !== 'Approved'}>
                           <Link href={`/vendors/${vendorData.categorySlug}/${vendorData.slug}`} target="_blank">
                                <Eye className="mr-2 h-4 w-4" />
                                View Live Profile
                            </Link>
                        </Button>
                         {vendorData.status !== 'Approved' && <p className="text-[10px] text-primary-foreground/80 mt-2 text-center italic">Approved profiles are public.</p>}
                    </CardContent>
                </Card>
                <Card className="lg:col-span-2 shadow-sm">
                    <CardHeader className="p-4 md:p-6 pb-2">
                        <CardTitle className="text-lg md:text-xl">Profile Management</CardTitle>
                        <CardDescription className="text-xs md:text-sm">Update info, gallery, and packages.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6 pt-0">
                        <div className="text-xs md:text-sm space-y-1">
                            <p><strong>Business:</strong> {vendorData.businessName}</p>
                            <p><strong>Category:</strong> {vendorData.category}</p>
                        </div>
                         <Button asChild className="mt-3 md:mt-4 h-9 md:h-10 text-xs md:text-sm">
                           <Link href={`/vendors/dashboard/edit`}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit Profile
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
                 <Card className="shadow-sm">
                    <CardHeader className="p-4 md:p-6 pb-2">
                        <CardTitle className="text-lg md:text-xl flex items-center gap-2"><Image className="h-4 w-4" /> Gallery</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6 pt-0">
                        <p className="text-xs md:text-sm text-muted-foreground">{vendorData.galleryImages?.length || 0} images uploaded.</p>
                        <Button asChild variant="outline" className="mt-3 md:mt-4 w-full h-9 md:h-10 text-xs md:text-sm">
                            <Link href="/vendors/dashboard/media">
                                Manage Media
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
                <Card className="shadow-sm">
                    <CardHeader className="p-4 md:p-6 pb-2">
                        <CardTitle className="text-lg md:text-xl flex items-center gap-2"><Megaphone className="h-4 w-4" /> Offers</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6 pt-0">
                         <p className="text-xs md:text-sm text-muted-foreground">Promote your services.</p>
                        <Button asChild variant="outline" className="mt-3 md:mt-4 w-full h-9 md:h-10 text-xs md:text-sm">
                           <Link href="/vendors/dashboard/updates">
                               Manage Updates
                           </Link>
                        </Button>
                    </CardContent>
                </Card>
                 <Card className="shadow-sm">
                    <CardHeader className="p-4 md:p-6 pb-2">
                        <CardTitle className="text-lg md:text-xl flex items-center gap-2"><CalendarCheck className="h-4 w-4" /> Bookings</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6 pt-0">
                         <p className="text-xs md:text-sm text-muted-foreground">Manage your calendar.</p>
                        <Button asChild variant="outline" className="mt-3 md:mt-4 w-full h-9 md:h-10 text-xs md:text-sm">
                           <Link href="/vendors/dashboard/bookings">
                               View Bookings
                           </Link>
                        </Button>
                    </CardContent>
                </Card>
                <Card className="shadow-sm">
                    <CardHeader className="p-4 md:p-6 pb-2">
                        <CardTitle className="text-lg md:text-xl flex items-center gap-2"><BarChart2 className="h-4 w-4" /> Accounting</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6 pt-0">
                         <p className="text-xs md:text-sm text-muted-foreground">Track your finances.</p>
                        <Button asChild variant="outline" className="mt-3 md:mt-4 w-full h-9 md:h-10 text-xs md:text-sm">
                           <Link href="/vendors/dashboard/accounting">
                               View Finances
                           </Link>
                        </Button>
                    </CardContent>
                </Card>
                 <Card className="shadow-sm">
                    <CardHeader className="p-4 md:p-6 pb-2">
                        <CardTitle className="text-lg md:text-xl flex items-center gap-2"><Star className="h-4 w-4" /> Reviews</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6 pt-0">
                         <p className="text-xs md:text-sm text-muted-foreground">Client testimonials.</p>
                        <Button asChild variant="outline" className="mt-3 md:mt-4 w-full h-9 md:h-10 text-xs md:text-sm">
                           <Link href="/vendors/dashboard/reviews">
                               View Reviews
                           </Link>
                        </Button>
                    </CardContent>
                </Card>
                 <Card className="shadow-sm">
                    <CardHeader className="p-4 md:p-6 pb-2">
                        <CardTitle className="text-lg md:text-xl flex items-center gap-2"><BarChart2 className="h-4 w-4" /> Analytics</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6 pt-0">
                         <p className="text-xs md:text-sm text-muted-foreground">Profile traffic stats.</p>
                         <Button asChild variant="outline" className="mt-3 md:mt-4 w-full h-9 md:h-10 text-xs md:text-sm">
                           <Link href="/vendors/dashboard/analytics">
                               View Analytics
                           </Link>
                        </Button>
                    </CardContent>
                </Card>
                 <Card className="border-destructive shadow-sm">
                    <CardHeader className="p-4 md:p-6 pb-2">
                        <CardTitle className="text-lg md:text-xl text-destructive">Account</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6 pt-0">
                         <Button asChild variant="destructive" className="mt-3 md:mt-4 w-full h-9 md:h-10 text-xs md:text-sm">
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
