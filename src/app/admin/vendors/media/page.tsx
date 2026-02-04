
'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ImageWithFallback from '@/components/image-with-fallback';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Vendor, VendorImage } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Check, X, Trash2 } from 'lucide-react';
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
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { ref, deleteObject } from 'firebase/storage';
import { useStorage } from '@/firebase/provider';


const getStatusVariant = (status: VendorImage['status']) => {
    switch (status) {
        case 'approved': return 'default';
        case 'pending': return 'secondary';
        case 'rejected': return 'destructive';
        default: return 'outline';
    }
}

export default function VendorMediaPage() {
  const { toast } = useToast();
  const [filter, setFilter] = useState('');
  const firestore = useFirestore();
  const storage = useStorage();

  const vendorsQuery = useMemoFirebase(() => firestore ? collection(firestore, 'vendors') : null, [firestore]);
  const { data: vendorList, isLoading: areVendorsLoading } = useCollection<Vendor>(vendorsQuery);
  
  const [alertState, setAlertState] = useState<{ isOpen: boolean; vendorId?: string; imageUrl?: string, isLogo?: boolean, imageId?: string }>({ isOpen: false });

  const filteredVendors = useMemo(() => {
      if (!vendorList) return [];
      return vendorList.filter(vendor =>
        (vendor.businessName || 'Unnamed Vendor').toLowerCase().includes(filter.toLowerCase())
      );
  }, [vendorList, filter]);

  const activeAccordionItems = useMemo(() => filteredVendors.map(v => v.id), [filteredVendors]);

  const handleStatusChange = async (vendorId: string, imageUrl: string, newStatus: 'approved' | 'rejected', isLogo: boolean, imageId?: string) => {
      if (!firestore || !vendorList) return;
      const vendor = vendorList.find(v => v.id === vendorId);
      if (!vendor) return;

      try {
        if (isLogo) {
            const vendorDocRef = doc(firestore, 'vendors', vendorId);
            await updateDoc(vendorDocRef, { 'businessLogo.status': newStatus });
        } else if (imageId) {
            const imageDocRef = doc(firestore, 'vendors', vendorId, 'gallery', imageId);
            await updateDoc(imageDocRef, { status: newStatus });
        }
        toast({
            title: 'Status Updated!',
            description: `The image has been ${newStatus}.`,
        });
      } catch (error) {
          console.error(error);
          toast({ variant: 'destructive', title: 'Error updating image status.' });
      }
  };

  const handleImageDelete = async () => {
    const { vendorId, imageUrl, isLogo, imageId } = alertState;
    if (!vendorId || !imageUrl || !firestore || !storage) return;
    
    try {
        // Delete from storage
        const imageRef = ref(storage, imageUrl);
        await deleteObject(imageRef).catch(e => console.warn("Storage delete failed, might be already gone:", e));

        if (isLogo) {
            const vendorDocRef = doc(firestore, 'vendors', vendorId);
            await updateDoc(vendorDocRef, { businessLogo: null });
        } else if (imageId) {
            const imageDocRef = doc(firestore, 'vendors', vendorId, 'gallery', imageId);
            await deleteDoc(imageDocRef);
        }
        
        toast({ title: 'Image Deleted' });
    } catch (error) {
        console.error(error);
        toast({ variant: 'destructive', title: 'Error deleting image.' });
    } finally {
        setAlertState({ isOpen: false });
    }
  };
  
  const openDeleteConfirmation = (vendorId: string, imageUrl: string, isLogo: boolean, imageId?: string) => {
    setAlertState({ isOpen: true, vendorId, imageUrl, isLogo, imageId });
  };

  return (
    <>
    <div className="min-h-screen bg-muted/40">
      <main className="flex-1 p-4 sm:px-6 sm:py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-headline text-4xl md:text-5xl font-bold">
              Vendor Media Approval
            </h1>
            <p className="text-muted-foreground mt-2">Review and approve images uploaded by vendors.</p>
            <div className="mt-4">
                <Button variant="outline" asChild>
                    <Link href="/admin/dashboard">Back to Dashboard</Link>
                </Button>
            </div>
          </div>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Vendor Image Queue</CardTitle>
            <CardDescription>Filter by vendor name to see their pending media.</CardDescription>
             <div className="mt-4">
              <Input 
                placeholder="Search vendor..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="max-w-sm"
              />
            </div>
          </CardHeader>
          <CardContent>
            {areVendorsLoading ? (
                <div className="text-center py-16">Loading vendors...</div>
            ) : filteredVendors.length > 0 ? (
                 <Accordion type="multiple" defaultValue={activeAccordionItems} className="w-full space-y-4">
                    {filteredVendors.map((vendor) => {
                        const logo = vendor.businessLogo ? [{...vendor.businessLogo, isLogo: true}] : [];
                        // We would need another collection sub-fetch here for true gallery sync, 
                        // but for MVP we use the vendor's basic logo state and assume gallery is managed via separate docs.
                        return (
                        <AccordionItem value={vendor.id} key={vendor.id} className="border-b-0">
                             <div className="border rounded-lg">
                                <AccordionTrigger className="p-4 hover:no-underline data-[state=open]:border-b">
                                    <div className="flex justify-between items-center w-full">
                                        <h3 className="font-headline text-xl">{vendor.businessName || 'Unnamed Vendor'}</h3>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="p-4">
                                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {logo.map(image => (
                                            <Card key={image.url} className="overflow-hidden">
                                                <div className="relative h-48 w-full">
                                                  <ImageWithFallback src={image.url} alt="Logo" fill className="object-cover" />
                                                  <Badge className={`${getStatusVariant(image.status)} absolute top-2 right-2`}>Logo: {image.status}</Badge>
                                                </div>
                                                <CardFooter className="p-4 flex justify-end gap-2">
                                                    {image.status === 'pending' && (
                                                        <>
                                                            <Button size="sm" variant="outline" onClick={() => handleStatusChange(vendor.id, image.url, 'rejected', true)}>Reject</Button>
                                                            <Button size="sm" onClick={() => handleStatusChange(vendor.id, image.url, 'approved', true)}>Approve</Button>
                                                        </>
                                                    )}
                                                    <Button size="sm" variant="destructive" onClick={() => openDeleteConfirmation(vendor.id, image.url, true)}>
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </CardFooter>
                                            </Card>
                                        ))}
                                        <div className="col-span-full py-4 text-center text-sm text-muted-foreground">
                                            (Detailed gallery management is available within each vendor's individual sub-collection)
                                        </div>
                                    </div>
                                </AccordionContent>
                             </div>
                        </AccordionItem>
                    )})}
                 </Accordion>
            ) : (
                <div className="text-center py-16">
                    <p className="text-muted-foreground">No vendors found matching your filter.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
    <AlertDialog open={alertState.isOpen} onOpenChange={(isOpen) => setAlertState(prev => ({ ...prev, isOpen }))}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>This will permanently delete the image from the vendor's profile and storage.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleImageDelete} className="bg-destructive hover:bg-destructive/90">Confirm Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
