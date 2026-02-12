
'use client';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, getDoc, setDoc, where, query } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useMemo, useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Users, Building, PenSquare, Eye, Image, Download, FileImage, BarChart, AlertTriangle, CheckCircle, Clock, FileText, CalendarCheck2, Star, TrendingUp, Wallet, Percent, BarChart2 as AccountingIcon, Megaphone } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { Vendor, UserProfile } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';

export default function AdminDashboardPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [isAdmin, setIsAdmin] = useState(false);
  const [isCheckingAdmin, setIsCheckingAdmin] = useState(true);

  useEffect(() => {
    async function checkAdminStatus() {
      if (user && firestore) {
        try {
            const adminRoleDoc = doc(firestore, 'roles_admin', user.uid);
            const docSnap = await getDoc(adminRoleDoc);
            setIsAdmin(docSnap.exists());
        } catch (e) {
            console.error("Error checking admin status: ", e);
            setIsAdmin(false);
        } finally {
            setIsCheckingAdmin(false);
        }
      } else if (!isUserLoading) {
        setIsCheckingAdmin(false);
      }
    }
    checkAdminStatus();
  }, [user, isUserLoading, firestore]);
  
  const vendorsQuery = useMemoFirebase(
    () => (firestore && isAdmin ? collection(firestore, 'vendors') : null),
    [firestore, isAdmin]
  );
  
  const usersCollectionRef = useMemoFirebase(
    () => (firestore && isAdmin ? collection(firestore, 'users') : null),
    [firestore, isAdmin]
  );

  const clientsQuery = useMemoFirebase(
    () => usersCollectionRef ? query(usersCollectionRef, where('role', '==', 'Customer')) : null,
    [usersCollectionRef]
  );

  const { data: vendors, isLoading: isVendorsLoading } = useCollection<Vendor>(vendorsQuery);
  const { data: clients, isLoading: areClientsLoading } = useCollection<UserProfile>(clientsQuery);
  
  const pendingVendors = useMemo(() => vendors?.filter(v => v.status === 'Pending') || [], [vendors]);
  const pendingMediaCount = useMemo(() => {
    if (!vendors) return 0;
    return vendors.reduce((count, vendor) => {
      const logoPending = vendor.businessLogo?.status === 'pending' ? 1 : 0;
      const galleryPending = (vendor.galleryImages || []).filter(img => img.status === 'pending').length;
      return count + logoPending + galleryPending;
    }, 0);
  }, [vendors]);


  useEffect(() => {
    if (!isUserLoading && !isCheckingAdmin && !user) {
        router.push('/login?redirect=/admin/dashboard');
    }
  }, [isUserLoading, isCheckingAdmin, user, router]);

  const makeAdmin = async () => {
    if (user && firestore) {
      try {
        const adminRoleDoc = doc(firestore, 'roles_admin', user.uid);
        await setDoc(adminRoleDoc, { admin: true });
        
        const userDocRef = doc(firestore, 'users', user.uid);
        await setDoc(userDocRef, { role: 'Admin' }, { merge: true });

        setIsAdmin(true);
        toast({
          title: 'Success!',
          description: 'You have been granted admin privileges.',
        });
      } catch (error) {
        console.error('Error granting admin privileges:', error);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not grant admin privileges. Please check Firestore rules.',
        });
      }
    }
  };

  const isLoading = isUserLoading || isCheckingAdmin || isVendorsLoading || areClientsLoading;

  if (isLoading && !user) {
    return (
      <div className="container py-8 pt-20">
        <Skeleton className="h-8 w-1/4 mb-4" />
        <Skeleton className="h-4 w-1/2 mb-6" />
        <div className="space-y-3">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </div>
    );
  }

  if (!user && !isUserLoading) {
    return null;
  }

  if (!isAdmin && !isCheckingAdmin) {
    return (
      <div className="container py-12 text-center pt-24">
        <h1 className="font-headline text-3xl md:text-4xl font-bold text-destructive">
          Access Denied
        </h1>
        <p className="mt-3 text-muted-foreground text-sm md:text-base">
          You do not have permission to view this page.
        </p>
        {user && (user.email === 'amanathshadiya@gmail.com' || user.email === 'ktshuhaibs@gmail.com') && (
          <Button onClick={makeAdmin} className="mt-6">
            Make Me Admin
          </Button>
        )}
      </div>
    );
  }

  return (
    <>
    <div className="min-h-screen bg-muted/40 pt-6">
        <main className="flex-1 p-4 sm:px-6 sm:py-8 mt-12 md:mt-16">
             <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="font-headline text-3xl md:text-5xl font-bold">
                  Admin Dashboard
                  </h1>
                  <p className="text-muted-foreground mt-1 text-sm md:text-base">Overview of platform activity.</p>
                </div>
            </div>
            
            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6">
                <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-1 md:pb-2 p-3 md:p-6">
                        <CardTitle className="text-xs md:text-sm font-medium">Vendors</CardTitle>
                        <Building className="h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent className="p-3 md:p-6 pt-0 md:pt-0">
                        {isLoading ? <Skeleton className="h-6 w-1/2"/> : <div className="text-lg md:text-2xl font-bold">{(vendors || []).length}</div>}
                        <p className="text-[10px] md:text-xs text-muted-foreground">Total registered</p>
                    </CardContent>
                </Card>
                 <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-1 md:pb-2 p-3 md:p-6">
                        <CardTitle className="text-xs md:text-sm font-medium">Clients</CardTitle>
                        <Users className="h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent className="p-3 md:p-6 pt-0 md:pt-0">
                        {isLoading ? <Skeleton className="h-6 w-1/2"/> : <div className="text-lg md:text-2xl font-bold">{(clients || []).length}</div>}
                        <p className="text-[10px] md:text-xs text-muted-foreground">Registered customers</p>
                    </CardContent>
                </Card>
                 <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-1 md:pb-2 p-3 md:p-6">
                        <CardTitle className="text-xs md:text-sm font-medium">Pending</CardTitle>
                        <Clock className="h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent className="p-3 md:p-6 pt-0 md:pt-0">
                        {isLoading ? <Skeleton className="h-6 w-1/2"/> : <div className="text-lg md:text-2xl font-bold">{pendingVendors.length}</div>}
                        <p className="text-[10px] md:text-xs text-muted-foreground">Vendor reviews</p>
                    </CardContent>
                </Card>
                 <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-1 md:pb-2 p-3 md:p-6">
                        <CardTitle className="text-xs md:text-sm font-medium">Media</CardTitle>
                        <Image className="h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent className="p-3 md:p-6 pt-0 md:pt-0">
                        {isLoading ? <Skeleton className="h-6 w-1/2"/> : <div className="text-lg md:text-2xl font-bold">{pendingMediaCount}</div>}
                        <p className="text-[10px] md:text-xs text-muted-foreground">Approval queue</p>
                    </CardContent>
                </Card>
            </div>

            {/* Alerts & Quick Actions */}
            <Card className="mb-6 border-primary/20 bg-primary/5 shadow-sm">
                <CardHeader className="p-4 md:p-6 pb-2">
                    <CardTitle className="flex items-center gap-2 text-base md:text-lg"><Megaphone className="h-4 w-4 md:h-5 md:w-5 text-primary" /> Ads & Promotions</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 p-4 md:p-6 pt-0">
                    <Link href="/admin/ads" className="block p-3 md:p-4 bg-background border rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center">
                            <div className="p-2 bg-primary/10 rounded-full mr-3 md:mr-4">
                                <Megaphone className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                            </div>
                            <div>
                                <p className="font-semibold text-sm md:text-base">Manage Site Ads</p>
                                <p className="text-[10px] md:text-xs text-muted-foreground">Create popups and banners.</p>
                            </div>
                        </div>
                    </Link>
                    <div className="p-3 md:p-4 bg-background border rounded-lg">
                        <div className="flex items-center">
                            <div className="p-2 bg-green-500/10 rounded-full mr-3 md:mr-4">
                                <TrendingUp className="h-5 w-5 md:h-6 md:w-6 text-green-600" />
                            </div>
                            <div>
                                <p className="font-semibold text-sm md:text-base">Live Ads</p>
                                <p className="text-[10px] md:text-xs text-muted-foreground">Monitor live campaigns.</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
            
            {/* Management Panels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                 <Card className="hover:bg-muted/50 transition-colors shadow-sm">
                    <Link href="/admin/vendors">
                        <CardHeader className="p-4 md:p-6 pb-1 md:pb-2">
                            <CardTitle className="text-base md:text-lg flex items-center gap-2"><Building className="h-4 w-4 md:h-5 md:w-5" /> Vendors</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                            <p className="text-xs md:text-sm text-muted-foreground">Approve and edit profiles.</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors shadow-sm">
                    <Link href="/admin/ranking">
                        <CardHeader className="p-4 md:p-6 pb-1 md:pb-2">
                            <CardTitle className="text-base md:text-lg flex items-center gap-2"><BarChart className="h-4 w-4 md:h-5 md:w-5" /> Ranking</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                            <p className="text-xs md:text-sm text-muted-foreground">Set manual listing priorities.</p>
                        </CardContent>
                    </Link>
                </Card>
                <Card className="hover:bg-muted/50 transition-colors shadow-sm">
                    <Link href="/admin/clients">
                        <CardHeader className="p-4 md:p-6 pb-1 md:pb-2">
                            <CardTitle className="text-base md:text-lg flex items-center gap-2"><Users className="h-4 w-4 md:h-5 md:w-5" /> Clients</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                           <p className="text-xs md:text-sm text-muted-foreground">Manage user accounts.</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors shadow-sm">
                    <Link href="/admin/leads">
                        <CardHeader className="p-4 md:p-6 pb-1 md:pb-2">
                            <CardTitle className="text-base md:text-lg flex items-center gap-2"><FileText className="h-4 w-4 md:h-5 md:w-5" /> Leads</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                            <p className="text-xs md:text-sm text-muted-foreground">Track customer inquiries.</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors shadow-sm">
                    <Link href="/admin/bookings">
                        <CardHeader className="p-4 md:p-6 pb-1 md:pb-2">
                            <CardTitle className="text-base md:text-lg flex items-center gap-2"><CalendarCheck2 className="h-4 w-4 md:h-5 md:w-5" /> Bookings</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                            <p className="text-xs md:text-sm text-muted-foreground">View platform bookings.</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors shadow-sm">
                    <Link href="/admin/accounting">
                        <CardHeader className="p-4 md:p-6 pb-1 md:pb-2">
                            <CardTitle className="text-base md:text-lg flex items-center gap-2"><AccountingIcon className="h-4 w-4 md:h-5 md:w-5" /> Accounting</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                            <p className="text-xs md:text-sm text-muted-foreground">Oversee vendor finances.</p>
                        </CardContent>
                    </Link>
                </Card>
                <Card className="hover:bg-muted/50 transition-colors shadow-sm">
                    <Link href="/admin/reviews">
                        <CardHeader className="p-4 md:p-6 pb-1 md:pb-2">
                            <CardTitle className="text-base md:text-lg flex items-center gap-2"><Star className="h-4 w-4 md:h-5 md:w-5" /> Reviews</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                            <p className="text-xs md:text-sm text-muted-foreground">Moderate user feedback.</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors shadow-sm">
                    <Link href="/admin/blog">
                        <CardHeader className="p-4 md:p-6 pb-1 md:pb-2">
                            <CardTitle className="text-base md:text-lg flex items-center gap-2"><PenSquare className="h-4 w-4 md:h-5 md:w-5" /> Blog</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                            <p className="text-xs md:text-sm text-muted-foreground">Manage articles and tips.</p>
                        </CardContent>
                    </Link>
                </Card>
                <Card className="hover:bg-muted/50 transition-colors shadow-sm">
                    <Link href="/admin/vendors/media">
                        <CardHeader className="p-4 md:p-6 pb-1 md:pb-2">
                            <CardTitle className="text-base md:text-lg flex items-center gap-2"><FileImage className="h-4 w-4 md:h-5 md:w-5" /> Media Approval</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                            <p className="text-xs md:text-sm text-muted-foreground">Approve portfolio images.</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors shadow-sm">
                    <Link href="/admin/analytics">
                        <CardHeader className="p-4 md:p-6 pb-1 md:pb-2">
                            <CardTitle className="text-base md:text-lg flex items-center gap-2"><BarChart className="h-4 w-4 md:h-5 md:w-5" /> Analytics</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                            <p className="text-xs md:text-sm text-muted-foreground">Visitor and traffic data.</p>
                        </CardContent>
                    </Link>
                </Card>
            </div>
        </main>
    </div>
    </>
  );
}
