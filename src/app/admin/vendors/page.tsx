
'use client';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useMemo, useState, useCallback, ChangeEvent, useEffect } from 'react';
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
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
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
import { MoreHorizontal, PenSquare, Eye, Download, Users, Mail, Phone, ChevronsUpDown, Check } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { Vendor } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { VendorTableToolbar } from '@/components/vendors/vendor-table-toolbar';
import { Input } from '@/components/ui/input';
import { useDebounce } from 'use-debounce';
import { startOfDay, startOfWeek, startOfMonth, startOfYear } from 'date-fns';

type GroupedVendors = {
  [category: string]: {
    Sponsored: Vendor[];
    Premium: Vendor[];
    Free: Vendor[];
  };
};

export default function AdminVendorsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [actionType, setActionType] = useState<'delete' | null>(null);
  
  const [filters, setFilters] = useState({
    name: '',
    category: '',
    city: '',
    status: '',
    dateRange: '',
  });

  const [localRanks, setLocalRanks] = useState<Record<string, number | undefined>>({});
  const [debouncedRanks] = useDebounce(localRanks, 1000);

  const vendorsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'vendors') : null),
    [firestore]
  );
  
  const { data: vendors, isLoading: isVendorsLoading } = useCollection<Vendor>(vendorsQuery);

  const handleRankChange = (vendorId: string, e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const rank = value === '' ? undefined : parseInt(value, 10);
    setLocalRanks(prev => ({ ...prev, [vendorId]: rank }));
  };

  const updateRankInFirestore = useCallback(async (vendorId: string, rank: number | undefined) => {
    if (!firestore) return;
    const vendorDocRef = doc(firestore, 'vendors', vendorId);
    try {
      await updateDoc(vendorDocRef, { priorityRank: rank ?? null });
      toast({
        title: 'Rank Updated',
        description: `Priority rank for the vendor has been updated.`,
      });
    } catch (error) {
      console.error('Error updating vendor rank:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not update vendor rank.',
      });
    }
  }, [firestore, toast]);
  
  useEffect(() => {
    Object.keys(debouncedRanks).forEach(vendorId => {
      const rank = debouncedRanks[vendorId];
      if (vendors?.find(v => v.id === vendorId)?.priorityRank !== rank) {
        updateRankInFirestore(vendorId, rank);
      }
    });
  }, [debouncedRanks, vendors, updateRankInFirestore]);

  const filteredVendors = useMemo(() => {
    if (!vendors) return [];
    
    const now = new Date();
    let startDate: Date | null = null;

    switch (filters.dateRange) {
        case 'daily':
            startDate = startOfDay(now);
            break;
        case 'weekly':
            startDate = startOfWeek(now);
            break;
        case 'monthly':
            startDate = startOfMonth(now);
            break;
        case 'yearly':
            startDate = startOfYear(now);
            break;
    }

    return vendors.filter(vendor => {
        const nameMatch = filters.name ? vendor.businessName.toLowerCase().includes(filters.name.toLowerCase()) : true;
        const categoryMatch = filters.category ? vendor.category === filters.category : true;
        const cityMatch = filters.city ? vendor.city === filters.city : true;
        const statusMatch = filters.status ? vendor.status === filters.status : true;
        
        let dateMatch = true;
        if (startDate && vendor.dateOfRegistration?.seconds) {
            const joinDate = new Date(vendor.dateOfRegistration.seconds * 1000);
            dateMatch = joinDate >= startDate;
        } else if (startDate && !vendor.dateOfRegistration) {
            dateMatch = false; // Don't include vendors without a join date if filtering by date
        }

        return nameMatch && categoryMatch && cityMatch && statusMatch && dateMatch;
    });
  }, [vendors, filters]);

  const vendorsByCategory = useMemo(() => {
    if (!vendors) return {};
    return vendors.reduce((acc, vendor) => {
        const category = vendor.category || 'Uncategorized';
        if (!acc[category]) {
            acc[category] = { Sponsored: [], Premium: [], Free: [] };
        }
        const listingType = vendor.listingType || 'Free';
        acc[category][listingType].push(vendor);
        
        // Sort within each listing type
        Object.keys(acc[category]).forEach(key => {
            const typedKey = key as keyof typeof acc[typeof category];
            acc[category][typedKey].sort((a,b) => (a.priorityRank || 999) - (b.priorityRank || 999))
        });
        
        return acc;
    }, {} as GroupedVendors);
  }, [vendors]);

  if (!isUserLoading && !user) {
    router.push('/login?redirect=/admin/vendors');
  }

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

   const getListingTypeVariant = (listingType?: 'Free' | 'Premium' | 'Sponsored') => {
    switch (listingType) {
      case 'Sponsored': return 'default';
      case 'Premium': return 'secondary';
      default: return 'outline';
    }
  }
  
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

    const tableColumns = ["Reg. No.", "Business Name", "Category", "Contact Person", "Phone", "Email", "City"];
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

  return (
    <>
      <div className="min-h-screen bg-muted/40">
        <main className="flex-1 p-4 sm:px-6 sm:py-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-headline text-4xl md:text-5xl font-bold">
                Vendor Management
              </h1>
              <p className="text-muted-foreground mt-2">Approve, edit, and manage vendors.</p>
              <div className="mt-4">
                  <Button variant="outline" asChild>
                    <Link href="/admin/dashboard">Back to Dashboard</Link>
                  </Button>
                </div>
            </div>
            <Button onClick={handleDownloadPdf}>
              <Download className="mr-2 h-4 w-4" /> Download PDF
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>All Vendors List</CardTitle>
              <CardDescription>Use the filters to narrow down the list of vendors.</CardDescription>
            </CardHeader>
            <CardContent>
              <VendorTableToolbar filters={filters} onFilterChange={setFilters} />
              <div className="rounded-md border mt-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Business Name</TableHead>
                      <TableHead>Contact Info</TableHead>
                      <TableHead>Date Joined</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Listing</TableHead>
                      <TableHead>Rank</TableHead>
                      <TableHead>
                        <span className="sr-only">Actions</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isUserLoading || isVendorsLoading ? (
                      [...Array(5)].map((_, i) => (
                        <TableRow key={i}>
                          <TableCell colSpan={7}><Skeleton className="h-8 w-full" /></TableCell>
                        </TableRow>
                      ))
                    ) : filteredVendors && filteredVendors.length > 0 ? (
                      filteredVendors.map((vendor) => (
                        <TableRow key={vendor.id}>
                          <TableCell className="font-medium">{vendor.businessName}</TableCell>
                          <TableCell>
                            <div className="flex flex-col gap-1">
                                <span className="flex items-center gap-2 text-xs"><Mail className="h-3 w-3"/>{vendor.emailId}</span>
                                <span className="flex items-center gap-2 text-xs"><Phone className="h-3 w-3"/>{vendor.phoneNumber}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            {vendor.dateOfRegistration?.seconds
                                ? new Date(vendor.dateOfRegistration.seconds * 1000).toLocaleDateString()
                                : 'N/A'
                            }
                          </TableCell>
                          <TableCell>
                            <Badge variant={getStatusVariant(vendor.status)}>
                              {vendor.status}
                            </Badge>
                          </TableCell>
                           <TableCell>
                            <Badge variant={getListingTypeVariant(vendor.listingType)}>
                              {vendor.listingType || 'Free'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                             <Input 
                                type="number" 
                                className="h-8 w-16" 
                                value={localRanks[vendor.id] ?? vendor.priorityRank ?? ''} 
                                onChange={(e) => handleRankChange(vendor.id, e)}
                                placeholder="N/A"
                              />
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
                        <TableCell colSpan={7} className="h-24 text-center">
                          No vendors found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-8">
            <CardHeader>
                <CardTitle>Vendors by Category</CardTitle>
                <CardDescription>View and manage vendor priority within each category and subscription tier.</CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="multiple" className="w-full space-y-4">
                    {Object.entries(vendorsByCategory).map(([category, listings]) => (
                        <AccordionItem value={category} key={category} className="border-b-0">
                            <div className="border rounded-lg">
                                <AccordionTrigger className="p-4 hover:no-underline data-[state=open]:border-b">
                                    <div className="flex justify-between items-center w-full">
                                        <h3 className="font-headline text-xl">{category}</h3>
                                        <Badge variant="secondary">{Object.values(listings).flat().length} vendors</Badge>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="p-4 space-y-6">
                                    {(['Sponsored', 'Premium', 'Free'] as const).map(tier => (
                                        listings[tier].length > 0 && (
                                            <div key={tier}>
                                                <h4 className="font-semibold mb-2 flex items-center">
                                                    <Badge variant={getListingTypeVariant(tier)} className="mr-2">{tier}</Badge>
                                                    Vendors
                                                </h4>
                                                <div className="border rounded-md">
                                                    <Table>
                                                        <TableHeader>
                                                            <TableRow>
                                                                <TableHead>Vendor Name</TableHead>
                                                                <TableHead>Status</TableHead>
                                                                <TableHead>Priority Rank</TableHead>
                                                                <TableHead className="text-right">Actions</TableHead>
                                                            </TableRow>
                                                        </TableHeader>
                                                         <TableBody>
                                                            {listings[tier].map(vendor => (
                                                                <TableRow key={vendor.id}>
                                                                    <TableCell className="font-medium">{vendor.businessName}</TableCell>
                                                                    <TableCell><Badge variant={getStatusVariant(vendor.status)}>{vendor.status}</Badge></TableCell>
                                                                    <TableCell>
                                                                        <Input 
                                                                            type="number" 
                                                                            className="h-8 w-20" 
                                                                            value={localRanks[vendor.id] ?? vendor.priorityRank ?? ''}
                                                                            onChange={(e) => handleRankChange(vendor.id, e)}
                                                                            placeholder="N/A"
                                                                        />
                                                                    </TableCell>
                                                                    <TableCell className="text-right">
                                                                        <Button variant="outline" size="sm" asChild>
                                                                            <Link href={`/admin/vendors/${vendor.id}/edit`}>Manage</Link>
                                                                        </Button>
                                                                    </TableCell>
                                                                </TableRow>
                                                            ))}
                                                        </TableBody>
                                                    </Table>
                                                </div>
                                            </div>
                                        )
                                    ))}
                                </AccordionContent>
                            </div>
                        </AccordionItem>
                    ))}
                </Accordion>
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
