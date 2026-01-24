
'use client';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, getDoc, setDoc, where, query, documentId } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useMemo, useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Users, Building, PenSquare, Eye, Image, Download, FileImage, BarChart, AlertTriangle, CheckCircle, Clock, FileText, CalendarCheck2, Star, TrendingUp, Wallet, Percent, BarChart2 as AccountingIcon } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { Vendor, UserProfile, DailyAnalytics } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { format } from 'date-fns';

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

  const isLoading = isUserLoading || isCheckingAdmin || isVendorsLoading || areClientsLoading || isMonthLoading;

  if (isLoading && !user) {
    return (
      <div className="container py-12 pt-24">
        <Skeleton className="h-8 w-1/4 mb-4" />
        <Skeleton className="h-4 w-1/2 mb-8" />
        <div className="space-y-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  if (!user && !isUserLoading) {
    return null;
  }

  if (!isAdmin && !isCheckingAdmin) {
    return (
      <div className="container py-16 text-center pt-24">
        <h1 className="font-headline text-4xl font-bold text-destructive">
          Access Denied
        </h1>
        <p className="mt-4 text-muted-foreground">
          You do not have permission to view this page.
        </p>
        {user && user.email === 'amanathshadiya@gmail.com' && (
          <Button onClick={makeAdmin} className="mt-6">
            Make Me Admin
          </Button>
        )}
      </div>
    );
  }

  return (
    <>
    <div className="min-h-screen bg-muted/40 pt-10">
        <main className="flex-1 p-4 sm:px-6 sm:py-12 mt-16">
             <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="font-headline text-4xl md:text-5xl font-bold">
                  Admin Dashboard
                  </h1>
                  <p className="text-muted-foreground mt-2">An overview of your platform's activity.</p>
                </div>
            </div>
            
            {/* Key Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Total Vendors</CardTitle>
                        <Building className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {isLoading ? <Skeleton className="h-8 w-1/2"/> : <div className="text-2xl font-bold">{(vendors || []).length}</div>}
                        <p className="text-xs text-muted-foreground">All registered vendors</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {isLoading ? <Skeleton className="h-8 w-1/2"/> : <div className="text-2xl font-bold">{(clients || []).length}</div>}
                        <p className="text-xs text-muted-foreground">All registered customers</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {isLoading ? <Skeleton className="h-8 w-1/2"/> : <div className="text-2xl font-bold">{pendingVendors.length}</div>}
                        <p className="text-xs text-muted-foreground">Vendors waiting for review</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Pending Media</CardTitle>
                        <Image className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {isLoading ? <Skeleton className="h-8 w-1/2"/> : <div className="text-2xl font-bold">{pendingMediaCount}</div>}
                        <p className="text-xs text-muted-foreground">Images needing approval</p>
                    </CardContent>
                </Card>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Monthly Visitors</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {isLoading ? <Skeleton className="h-8 w-1/2"/> : <div className="text-2xl font-bold">{monthTotalVisitors}</div>}
                        <p className="text-xs text-muted-foreground">Unique visitors this month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Confirmed Bookings</CardTitle>
                        <CalendarCheck2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">54</div>
                        <p className="text-xs text-muted-foreground">This month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                        <Percent className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12.5%</div>
                        <p className="text-xs text-muted-foreground">Leads to Bookings</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <Wallet className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₹12,50,000</div>
                        <p className="text-xs text-muted-foreground">This fiscal year</p>
                    </CardContent>
                </Card>
            </div>


            {/* Alerts & Quick Actions */}
            <Card className="mb-8">
                <CardHeader>
                    <CardTitle>Alerts & Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {pendingVendors.length > 0 ? (
                        <Link href="/admin/vendors" className="block p-4 bg-yellow-50 border border-yellow-200 rounded-lg hover:bg-yellow-100 dark:bg-yellow-900/20 dark:border-yellow-800/50 dark:hover:bg-yellow-900/30">
                            <div className="flex items-center">
                                <AlertTriangle className="h-6 w-6 text-yellow-600 mr-4" />
                                <div>
                                    <p className="font-semibold text-yellow-800 dark:text-yellow-300">{pendingVendors.length} New Vendor(s) Pending Approval</p>
                                    <p className="text-sm text-yellow-600 dark:text-yellow-400">Click here to review and approve new vendors.</p>
                                </div>
                            </div>
                        </Link>
                    ) : (
                         <div className="p-4 bg-green-50 border border-green-200 rounded-lg dark:bg-green-900/20 dark:border-green-800/50">
                            <div className="flex items-center">
                                <CheckCircle className="h-6 w-6 text-green-600 mr-4" />
                                <div>
                                    <p className="font-semibold text-green-800 dark:text-green-300">Vendor Queue is Clear</p>
                                    <p className="text-sm text-green-600 dark:text-green-400">No new vendors are waiting for approval.</p>
                                </div>
                            </div>
                        </div>
                    )}
                    {pendingMediaCount > 0 ? (
                         <Link href="/admin/vendors/media" className="block p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 dark:bg-blue-900/20 dark:border-blue-800/50 dark:hover:bg-blue-900/30">
                            <div className="flex items-center">
                                <AlertTriangle className="h-6 w-6 text-blue-600 mr-4" />
                                <div>
                                    <p className="font-semibold text-blue-800 dark:text-blue-300">{pendingMediaCount} New Media Pending Approval</p>
                                    <p className="text-sm text-blue-600 dark:text-blue-400">Click here to review and approve new images.</p>
                                </div>
                            </div>
                        </Link>
                    ) : (
                         <div className="p-4 bg-green-50 border border-green-200 rounded-lg dark:bg-green-900/20 dark:border-green-800/50">
                            <div className="flex items-center">
                                <CheckCircle className="h-6 w-6 text-green-600 mr-4" />
                                <div>
                                    <p className="font-semibold text-green-800 dark:text-green-300">Media Queue is Clear</p>
                                    <p className="text-sm text-green-600 dark:text-green-400">No new media is waiting for approval.</p>
                                </div>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
            
            {/* Management Panels */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/vendors">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2"><Building className="h-5 w-5" /> Vendor Management</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Approve, edit, and manage all vendors</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/ranking">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2"><BarChart className="h-5 w-5" /> Vendor Ranking</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Prioritize and reorder vendor listings</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/analytics">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2"><TrendingUp className="h-5 w-5" /> Vendor Analytics</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Track page views for vendors</p>
                        </CardContent>
                    </Link>
                </Card>
                <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/clients">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2"><Users className="h-5 w-5" /> Client Management</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <p className="text-sm text-muted-foreground">View and manage customer accounts</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/leads">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2"><FileText className="h-5 w-5" /> Lead Management</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Track and manage customer inquiries</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/bookings">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2"><CalendarCheck2 className="h-5 w-5" /> Booking Management</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">View and confirm vendor bookings</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/accounting">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2"><AccountingIcon className="h-5 w-5" /> Accounting Management</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Oversee vendor finances</p>
                        </CardContent>
                    </Link>
                </Card>
                <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/reviews">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2"><Star className="h-5 w-5" /> Review Management</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Moderate and manage user reviews</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/blog">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2"><PenSquare className="h-5 w-5" /> Blog Management</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Create, edit, and manage posts</p>
                        </CardContent>
                    </Link>
                </Card>
                <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/vendors/media">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2"><FileImage className="h-5 w-5" /> Vendor Media</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Approve vendor-uploaded images</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/media">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2"><Image className="h-5 w-5" /> Site Media</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Manage common site images</p>
                        </CardContent>
                    </Link>
                </Card>
            </div>
        </main>
    </div>
    </>
  );
}

    