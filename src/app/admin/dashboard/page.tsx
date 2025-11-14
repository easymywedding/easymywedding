
'use client';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, updateDoc, deleteDoc, getDoc, setDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useMemo, useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { MoreHorizontal } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { Vendor } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [isAdmin, setIsAdmin] = useState(false);
  const [isCheckingAdmin, setIsCheckingAdmin] = useState(true);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [actionType, setActionType] = useState<'delete' | null>(null);

  const vendorsCollectionRef = useMemoFirebase(
    () => (firestore ? collection(firestore, 'vendors') : null),
    [firestore]
  );
  const { data: vendors, isLoading: isVendorsLoading } =
    useCollection<Vendor>(vendorsCollectionRef);

  useEffect(() => {
    async function checkAdminStatus() {
      if (user && firestore) {
        const adminRoleDoc = doc(firestore, 'roles_admin', user.uid);
        const docSnap = await getDoc(adminRoleDoc);
        setIsAdmin(docSnap.exists());
      } else {
        setIsAdmin(false);
      }
      setIsCheckingAdmin(false);
    }

    if (!isUserLoading) {
      checkAdminStatus();
    }
  }, [user, isUserLoading, firestore]);

  const handleMakeAdmin = async () => {
    if (!user || !firestore) return;

    const adminRoleDoc = doc(firestore, 'roles_admin', user.uid);
    try {
      await setDoc(adminRoleDoc, { admin: true });
      setIsAdmin(true);
      toast({
        title: 'Admin Role Granted',
        description: 'You are now an administrator.',
      });
    } catch (error) {
      console.error('Error granting admin role:', error);
       toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not grant admin role.',
      });
    }
  };

  const handleStatusChange = async (
    vendorId: string,
    status: 'Approved' | 'Rejected' | 'Suspended'
  ) => {
    if (!firestore) return;
    const vendorDocRef = doc(firestore, 'vendors', vendorId);
    try {
      await updateDoc(vendorDocRef, { status: status });
      toast({
        title: 'Status Updated',
        description: `Vendor has been ${status.toLowerCase()}.`,
      });
    } catch (error) {
      console.error('Error updating vendor status:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not update vendor status.',
      });
    }
  };

  const handleDeleteVendor = async (vendorId: string) => {
    if (!firestore) return;
    const vendorDocRef = doc(firestore, 'vendors', vendorId);
    try {
        await deleteDoc(vendorDocRef);
        // Note: You might also want to delete the associated user from Firebase Auth
        // and any images from Firebase Storage, which is a more advanced operation.
        toast({
            title: "Vendor Deleted",
            description: "The vendor has been permanently removed.",
        });
    } catch (error) {
        console.error("Error deleting vendor:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Could not delete vendor.",
        });
    }
  };

  const openConfirmationDialog = (vendor: Vendor, type: 'delete') => {
    setSelectedVendor(vendor);
    setActionType(type);
    setIsAlertOpen(true);
  };

  const handleConfirmAction = () => {
    if (!selectedVendor || !actionType) return;

    if (actionType === 'delete') {
      handleDeleteVendor(selectedVendor.id);
    }
    
    setIsAlertOpen(false);
    setSelectedVendor(null);
    setActionType(null);
  };


  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'default';
      case 'Pending':
        return 'secondary';
      case 'Rejected':
        return 'destructive';
      case 'Suspended':
        return 'outline';
      default:
        return 'outline';
    }
  };

  if (isUserLoading || isCheckingAdmin || isVendorsLoading) {
    return (
      <div className="container py-12">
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
    router.push('/login?redirect=/admin/dashboard');
    return null;
  }

  if (!isAdmin) {
    return (
      <div className="container py-16 text-center">
        <h1 className="font-headline text-4xl font-bold text-destructive">
          Access Denied
        </h1>
        <p className="mt-4 text-muted-foreground">
          You do not have permission to view this page.
        </p>
         {user.email === 'amanathshadiya@gmail.com' && (
           <Button onClick={handleMakeAdmin} className="mt-6">Make Me Admin</Button>
        )}
      </div>
    );
  }

  return (
    <>
    <div className="container py-12 md:py-16">
      <div className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground mt-2">Manage vendors and site settings.</p>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Business Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Contact Person</TableHead>
              <TableHead>City</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vendors && vendors.length > 0 ? (
              vendors.map((vendor) => (
                <TableRow key={vendor.id}>
                  <TableCell className="font-medium">{vendor.businessName}</TableCell>
                  <TableCell>{vendor.category}</TableCell>
                  <TableCell>{vendor.contactPerson}</TableCell>
                  <TableCell>{vendor.city}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(vendor.status)}>
                      {vendor.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem
                          onClick={() => handleStatusChange(vendor.id, 'Approved')}
                        >
                          Approve
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleStatusChange(vendor.id, 'Rejected')}
                        >
                          Reject
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleStatusChange(vendor.id, 'Suspended')}
                        >
                          Suspend
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <Link href={`/admin/vendors/${vendor.id}/edit`}>Edit Profile</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="text-destructive"
                            onSelect={() => openConfirmationDialog(vendor, 'delete')}
                        >
                            Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  No vendors found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
    <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              {actionType === 'delete' &&
                `This will permanently delete the vendor "${selectedVendor?.businessName}". This action cannot be undone.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmAction}
              className="bg-destructive hover:bg-destructive/90"
            >
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
