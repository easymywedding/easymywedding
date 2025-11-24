
'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Vendor, VendorImage } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Image, Upload, Trash2, Check, X } from 'lucide-react';
import ImageWithFallback from '@/components/image-with-fallback';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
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

export default function VendorMediaDashboardPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();
    const router = useRouter();
    const { toast } = useToast();

    const [imageToDelete, setImageToDelete] = useState<VendorImage | null>(null);

    const vendorDocRef = useMemoFirebase(
        () => (user ? doc(firestore, 'vendors', user.uid) : null),
        [user, firestore]
    );

    const { data: vendorData, isLoading: isVendorLoading } = useDoc<Vendor>(vendorDocRef);
    
    const handleImageDelete = async () => {
        if (!vendorDocRef || !vendorData || !imageToDelete) return;
        
        try {
            const updatedGallery = (vendorData.galleryImages || []).filter(img => img.url !== imageToDelete.url);
            let updatedLogo = vendorData.businessLogo;
            if (vendorData.businessLogo?.url === imageToDelete.url) {
                updatedLogo = null;
            }

            await updateDoc(vendorDocRef, {
                galleryImages: updatedGallery,
                businessLogo: updatedLogo
            });
            toast({ title: 'Image Deleted' });
        } catch (error) {
            console.error("Error deleting image:", error);
            toast({ variant: "destructive", title: "Error", description: "Could not delete image." });
        } finally {
            setImageToDelete(null);
        }
    };

    if (isUserLoading || isVendorLoading) {
        return (
            <div className="container py-12">
                <Skeleton className="h-8 w-1/4 mb-4" />
                <Skeleton className="h-4 w-1/2 mb-8" />
                <Skeleton className="h-96 w-full" />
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
            </div>
        );
    }

    const allImages = [
        ...(vendorData.businessLogo ? [{...vendorData.businessLogo, isLogo: true}] : []),
        ...(vendorData.galleryImages || []).map(img => ({...img, isLogo: false}))
    ];

    return (
        <>
            <div className="container py-12 md:py-16">
                <div className="mb-8">
                    <Button variant="outline" asChild>
                        <Link href="/vendors/dashboard">Back to Dashboard</Link>
                    </Button>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-3xl">Manage Your Gallery</CardTitle>
                        <CardDescription>
                            Review the status of your uploaded images. Uploaded images require admin approval before they appear on your public profile.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex justify-end mb-6">
                            <Button disabled>
                                <Upload className="mr-2 h-4 w-4" /> Upload New Images
                            </Button>
                        </div>
                        {allImages.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                {allImages.map((image, index) => (
                                    <Card key={index} className="overflow-hidden">
                                        <div className="relative h-48 w-full">
                                            <ImageWithFallback src={image.url} alt={image.isLogo ? "Business Logo" : `Gallery Image ${index}`} fill className="object-cover" />
                                            <div className="absolute top-2 right-2 flex items-center gap-1">
                                                {image.isLogo && <Badge variant="secondary">Logo</Badge>}
                                                <Badge variant={getStatusVariant(image.status)}>{image.status}</Badge>
                                            </div>
                                        </div>
                                        <CardFooter className="p-2 flex justify-end">
                                            <AlertDialogTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setImageToDelete(image)}>
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </AlertDialogTrigger>
                                        </CardFooter>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16 border-2 border-dashed rounded-lg">
                                <Image className="mx-auto h-12 w-12 text-muted-foreground" />
                                <h3 className="mt-4 text-lg font-semibold">Your gallery is empty</h3>
                                <p className="mt-2 text-sm text-muted-foreground">Upload images to showcase your work to potential customers.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
             <AlertDialog open={!!imageToDelete} onOpenChange={(open) => !open && setImageToDelete(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete the image. This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleImageDelete} className="bg-destructive hover:bg-destructive/90">
                            Confirm Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
