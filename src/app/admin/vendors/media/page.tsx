
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ImageWithFallback from '@/components/image-with-fallback';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { vendors } from '@/lib/data';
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
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';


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
  const [vendorList, setVendorList] = useState<Vendor[]>(vendors);
  
  const [alertState, setAlertState] = useState<{ isOpen: boolean; vendorId?: string; imageUrl?: string }>({ isOpen: false });

  const filteredVendors = vendorList.filter(vendor =>
    vendor.businessName.toLowerCase().includes(filter.toLowerCase())
  );
  const activeAccordionItems = filteredVendors.map(v => v.id);

  const handleStatusChange = (vendorId: string, imageUrl: string, newStatus: 'approved' | 'rejected') => {
      // This is a simulation. In a real app, this would update Firestore.
      setVendorList(prevVendors => prevVendors.map(vendor => {
          if (vendor.id === vendorId) {
              const updatedGallery = vendor.galleryImages.map(image => 
                  image.url === imageUrl ? { ...image, status: newStatus } : image
              );
              let updatedLogo = vendor.businessLogo;
              if (vendor.businessLogo && vendor.businessLogo.url === imageUrl) {
                  updatedLogo = { ...vendor.businessLogo, status: newStatus };
              }
              return { ...vendor, galleryImages: updatedGallery, businessLogo: updatedLogo };
          }
          return vendor;
      }));
      toast({
          title: 'Status Updated!',
          description: `The image has been ${newStatus}.`,
      });
  };

  const handleImageDelete = (vendorId: string, imageUrl: string) => {
    setVendorList(prevVendors => prevVendors.map(vendor => {
        if (vendor.id === vendorId) {
            const updatedGallery = vendor.galleryImages.filter(image => image.url !== imageUrl);
            let updatedLogo = vendor.businessLogo;
            if (vendor.businessLogo && vendor.businessLogo.url === imageUrl) {
                updatedLogo = null;
            }
            return { ...vendor, galleryImages: updatedGallery, businessLogo: updatedLogo };
        }
        return vendor;
    }));
    toast({
        title: 'Image Deleted!',
        description: `The image has been removed from the vendor's profile.`,
    });
    setAlertState({ isOpen: false });
  };
  
  const openDeleteConfirmation = (vendorId: string, imageUrl: string) => {
    setAlertState({ isOpen: true, vendorId, imageUrl });
  };


  const allImages = (vendor: Vendor): VendorImage[] => {
      const images: VendorImage[] = [];
      // Use a unique key for the logo to avoid conflicts with gallery images having the same URL
      if (vendor.businessLogo) {
          images.push({ ...vendor.businessLogo, url: `${vendor.businessLogo.url}#logo` }); 
      }
      return [...images, ...vendor.galleryImages];
  }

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
            <CardDescription>A list of all vendors and their uploaded images.</CardDescription>
             <div className="mt-4">
              <Input 
                placeholder="Filter by vendor name..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="max-w-sm"
              />
            </div>
          </CardHeader>
          <CardContent>
            {filteredVendors.length > 0 ? (
                 <Accordion type="multiple" defaultValue={activeAccordionItems} className="w-full space-y-4">
                    {filteredVendors.map((vendor) => {
                        const images = allImages(vendor);
                        const pendingCount = images.filter(img => img.status === 'pending').length;
                        return (
                        <AccordionItem value={vendor.id} key={vendor.id} className="border-b-0">
                             <div className="border rounded-lg">
                                <AccordionTrigger className="p-4 hover:no-underline data-[state=open]:border-b">
                                    <div className="flex justify-between items-center w-full">
                                        <h3 className="font-headline text-xl">{vendor.businessName}</h3>
                                        {pendingCount > 0 && <Badge>{pendingCount} Pending</Badge>}
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="p-4">
                                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {images.map(image => {
                                          const originalUrl = image.url.split('#')[0];
                                          return (
                                            <Card key={image.url} className="overflow-hidden">
                                                <div className="relative h-48 w-full">
                                                  <ImageWithFallback src={originalUrl} alt={vendor.businessName} fill className="object-cover" />
                                                  <Badge className={getStatusVariant(image.status) + " absolute top-2 right-2"}>{image.status}</Badge>
                                                </div>
                                                <CardFooter className="p-4 flex justify-end gap-2">
                                                    {image.status === 'pending' && (
                                                        <>
                                                            <Button size="sm" variant="outline" className="text-destructive" onClick={() => handleStatusChange(vendor.id, originalUrl, 'rejected')}>
                                                                <X className="mr-2 h-4 w-4" /> Reject
                                                            </Button>
                                                             <Button size="sm" onClick={() => handleStatusChange(vendor.id, originalUrl, 'approved')}>
                                                                <Check className="mr-2 h-4 w-4" /> Approve
                                                            </Button>
                                                        </>
                                                    )}
                                                     {image.status === 'approved' && (
                                                        <Button 
                                                            size="sm"
                                                            variant="destructive"
                                                            onClick={() => openDeleteConfirmation(vendor.id, originalUrl)}
                                                        >
                                                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                                                        </Button>
                                                    )}
                                                </CardFooter>
                                            </Card>
                                        )})}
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
    <AlertDialog open={alertState.isOpen} onOpenChange={(isOpen) => setAlertState({ isOpen })}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the image from the vendor's profile. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => handleImageDelete(alertState.vendorId!, alertState.imageUrl!)}
              className={"bg-destructive hover:bg-destructive/90"}
            >
              Confirm Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
