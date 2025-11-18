
'use client';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, getDoc, setDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useMemo, useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Users, Building, PenSquare, Eye, Image, Download, FileImage, BarChart } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { Vendor } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';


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
  
  const { data: vendors, isLoading: isVendorsLoading } = useCollection<Vendor>(vendorsQuery);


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


  if (isUserLoading || isCheckingAdmin) {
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

  if (!user) {
    return null;
  }

  if (!isAdmin) {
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
                  <p className="text-muted-foreground mt-2">Manage your platform content and users.</p>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/vendors">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Vendor Management</CardTitle>
                            <Building className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{(vendors || []).length} Vendors</div>
                            <p className="text-xs text-muted-foreground">Approve, edit, and manage vendors</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/ranking">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Vendor Rank Management</CardTitle>
                            <BarChart className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">-</div>
                            <p className="text-xs text-muted-foreground">Prioritize vendor listings</p>
                        </CardContent>
                    </Link>
                </Card>
                <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/clients">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Client Management</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                           <div className="text-2xl font-bold">-</div>
                            <p className="text-xs text-muted-foreground">View and manage customer accounts</p>
                        </CardContent>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/blog">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Blog Management</CardTitle>
                            <PenSquare className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">-</div>
                            <p className="text-xs text-muted-foreground">Create, edit, and manage posts</p>
                        </CardContent>
                    </Link>
                </Card>
                <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/vendors/media">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Vendor Media</CardTitle>
                            <FileImage className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">-</div>
                            <p className="text-xs text-muted-foreground">Approve vendor images</p>
                        </CardContent>
                    </Link>
                </Card>
                <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/media">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Site Media</CardTitle>
                            <Image className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">-</div>
                            <p className="text-xs text-muted-foreground">Manage common site images</p>
                        </CardContent>
                    </Link>
                </Card>
            </div>
        </main>
    </div>
    </>
  );
}
