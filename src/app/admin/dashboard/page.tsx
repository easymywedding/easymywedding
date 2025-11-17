
'use client';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, updateDoc, deleteDoc, getDoc, setDoc, query, where } from 'firebase/firestore';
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
import { MoreHorizontal, Users, Building, PenSquare, Eye, Image, Download, FileImage } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { Vendor } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { VendorTableToolbar } from '@/components/vendors/vendor-table-toolbar';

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
  
  const [filters, setFilters] = useState({
    name: '',
    category: '',
    city: '',
    status: '',
  });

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

  const filteredVendors = useMemo(() => {
    if (!vendors) return [];
    return vendors.filter(vendor => {
        const nameMatch = filters.name ? vendor.businessName.toLowerCase().includes(filters.name.toLowerCase()) : true;
        const categoryMatch = filters.category ? vendor.category === filters.category : true;
        const cityMatch = filters.city ? vendor.city === filters.city : true;
        const statusMatch = filters.status ? vendor.status === filters.status : true;
        return nameMatch && categoryMatch && cityMatch && statusMatch;
    });
  }, [vendors, filters]);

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
  
  const handleDownloadPdf = () => {
    const dataToExport = filteredVendors.length > 0 ? filteredVendors : vendors;
    if (!dataToExport || dataToExport.length === 0) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "No vendor data available to download.",
        });
        return;
    }
    
    const doc = new jsPDF();
    
    doc.setFontSize(22);
    doc.text("Vendor Summary", 14, 20);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 26);

    const tableColumns = ["Reg. No.", "Business Name", "Category", "Contact Person", "Phone", "Email", "Address"];
    const tableRows = dataToExport.map(vendor => [
      vendor.registrationNumber || 'N/A',
      vendor.businessName,
      vendor.category,
      vendor.contactPerson,
      vendor.phoneNumber,
      vendor.emailId,
      vendor.city
    ]);

    autoTable(doc, {
        head: [tableColumns],
        body: tableRows,
        startY: 35,
        theme: 'striped',
        headStyles: { fillColor: [34, 34, 34] },
    });

    doc.save('vendor_summary.pdf');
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
                 <Button onClick={handleDownloadPdf}>
                    <Download className="mr-2 h-4 w-4" /> Download PDF
                </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/admin/dashboard">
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


            <Card>
                <CardHeader>
                    <CardTitle>Vendor List</CardTitle>
                    <CardDescription>A list of all vendors in the system.</CardDescription>
                </CardHeader>
                <CardContent>
                <VendorTableToolbar filters={filters} onFilterChange={setFilters} />
                <div className="rounded-md border mt-4">
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Reg. No.</TableHead>
                        <TableHead>Business Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Contact Person</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>City</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>
                            <span className="sr-only">Actions</span>
                        </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isVendorsLoading ? (
                            [...Array(5)].map((_, i) => (
                            <TableRow key={i}>
                                <TableCell colSpan={9}><Skeleton className="h-8 w-full" /></TableCell>
                            </TableRow>
                            ))
                        ) : filteredVendors && filteredVendors.length > 0 ? (
                        filteredVendors.map((vendor) => (
                            <TableRow key={vendor.id}>
                            <TableCell className="font-mono text-xs">{vendor.registrationNumber || 'N/A'}</TableCell>
                            <TableCell className="font-medium">{vendor.businessName}</TableCell>
                            <TableCell>{vendor.category}</TableCell>
                            <TableCell>{vendor.contactPerson}</TableCell>
                            <TableCell>{vendor.emailId}</TableCell>
                            <TableCell>{vendor.phoneNumber}</TableCell>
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
                                    <DropdownMenuItem asChild>
                                      <Link href={`/vendors/${vendor.categorySlug}/${vendor.id}`} target="_blank">
                                        <Eye className="mr-2 h-4 w-4" /> View Profile
                                      </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                      <Link href={`/admin/vendors/${vendor.id}/edit`}>
                                        <PenSquare className="mr-2 h-4 w-4" /> Edit Profile
                                      </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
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
                            <TableCell colSpan={9} className="h-24 text-center">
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
