'use client';

import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, updateDoc, setDoc, serverTimestamp, collection, deleteDoc } from 'firebase/firestore';
import { ref, getDownloadURL, uploadBytesResumable, deleteObject, type UploadTask } from 'firebase/storage';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Vendor, VendorImage } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Image, Upload, Trash2, Loader2, FileImage, Check, AlertCircle } from 'lucide-react';
import ImageWithFallback from '@/components/image-with-fallback';
import { useToast } from '@/hooks/use-toast';
import { useState, useRef, useEffect, useCallback } from 'react';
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { useStorage } from '@/firebase/provider';

type UploadStatus = {
  file: File;
  progress: number;
  error: string | null;
  downloadURL: string | null;
  status: 'uploading' | 'success' | 'error';
};

const getStatusVariant = (status: VendorImage['status']) => {
    switch (status) {
        case 'approved': return 'default';
        case 'pending': return 'secondary';
        case 'rejected': return 'destructive';
        default: return 'outline';
    }
};

export default function VendorMediaDashboardPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();
    const storage = useStorage();
    const router = useRouter();
    const { toast } = useToast();

    const [imageToDelete, setImageToDelete] = useState<VendorImage | null>(null);
    const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
    
    const [uploadType, setUploadType] = useState<'logo' | 'gallery'>('gallery');
    const [uploads, setUploads] = useState<Record<string, UploadStatus>>({});
    const fileInputRef = useRef<HTMLInputElement>(null);

    const vendorDocRef = useMemoFirebase(
        () => (user ? doc(firestore, 'vendors', user.uid) : null),
        [user, firestore]
    );

    const galleryCollectionRef = useMemoFirebase(
        () => (user ? collection(firestore, 'vendors', user.uid, 'gallery') : null),
        [user, firestore]
    );

    const { data: vendorData, isLoading: isVendorLoading } = useDoc<Vendor>(vendorDocRef);
    const { data: galleryData, isLoading: isGalleryLoading } = useCollection<VendorImage>(galleryCollectionRef);

    const handleFileSelection = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (!event.target.files || event.target.files.length === 0 || !user || !storage) return;

        setIsUploadDialogOpen(false);
        const files = Array.from(event.target.files);

        if (uploadType === 'logo' && files.length > 1) {
            toast({ variant: 'destructive', title: 'Single File Only', description: 'You can only upload one file for the logo.' });
            return;
        }

        for (const file of files) {
            const imageId = `${Date.now()}-${file.name}`;
            const storagePath = uploadType === 'logo' ? `vendors/${user.uid}/logo/${imageId}` : `vendors/${user.uid}/gallery/${imageId}`;
            const storageRef = ref(storage, storagePath);
            const uploadTask = uploadBytesResumable(storageRef, file);

            setUploads(prev => ({
                ...prev,
                [imageId]: { file, progress: 0, error: null, downloadURL: null, status: 'uploading' }
            }));

            uploadTask.on('state_changed',
                (snapshot) => {
                    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                    setUploads(prev => ({
                        ...prev,
                        [imageId]: { ...prev[imageId], progress, status: 'uploading' }
                    }));
                },
                (error) => {
                    console.error("Upload error:", error);
                    setUploads(prev => ({
                        ...prev,
                        [imageId]: { ...prev[imageId], error: error.message, status: 'error' }
                    }));
                    toast({ variant: "destructive", title: `Upload Failed: ${file.name}`, description: error.message });
                },
                async () => {
                    try {
                        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                        
                        const newImage: Omit<VendorImage, 'id'> = {
                            url: downloadURL,
                            status: 'pending' as const,
                            uploadDate: serverTimestamp(),
                        };
                        
                        if (uploadType === 'logo') {
                            await updateDoc(vendorDocRef!, { businessLogo: newImage });
                        } else {
                            const newImageDocRef = doc(galleryCollectionRef!, imageId);
                            await setDoc(newImageDocRef, newImage);
                        }
                        
                        setUploads(prev => ({
                            ...prev,
                            [imageId]: { ...prev[imageId], progress: 100, downloadURL, status: 'success' }
                        }));
                        toast({ title: 'Image uploaded!', description: 'Your new image is pending approval.' });

                    } catch (dbError: any) {
                        console.error("Firestore update error:", dbError);
                        setUploads(prev => ({
                            ...prev,
                            [imageId]: { ...prev[imageId], error: 'Failed to save image URL.', status: 'error' }
                        }));
                        toast({ variant: "destructive", title: `Database Error: ${file.name}`, description: dbError.message });
                    }
                }
            );
        }
    };
    
    const handleImageDelete = async () => {
        if (!vendorDocRef || !vendorData || !imageToDelete || !storage) return;
        
        try {
            // Delete from storage
            const imageRef = ref(storage, imageToDelete.url);
            await deleteObject(imageRef);

            // Delete from firestore
            if (imageToDelete.isLogo) {
                await updateDoc(vendorDocRef, { businessLogo: null });
            } else if (imageToDelete.id) {
                const imageDocRef = doc(galleryCollectionRef!, imageToDelete.id);
                await deleteDoc(imageDocRef);
            }
            
            toast({ title: 'Image Deleted' });
        } catch (error) {
            console.error("Error deleting image:", error);
            toast({ variant: "destructive", title: "Error", description: "Could not delete image." });
        } finally {
            setImageToDelete(null);
        }
    };

    if (isUserLoading || isVendorLoading || isGalleryLoading) {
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

    const allImages: (VendorImage & { isLogo?: boolean, id?: string })[] = [
        ...(vendorData.businessLogo ? [{...vendorData.businessLogo, isLogo: true}] : []),
        ...(galleryData || []).map(img => ({...img, isLogo: false}))
    ];

    const currentUploads = Object.values(uploads).filter(u => u.status !== 'success');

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
                            <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button disabled={currentUploads.length > 0}>
                                        {currentUploads.length > 0 ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                                        {currentUploads.length > 0 ? 'Uploading...' : 'Upload New Images'}
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Upload Images</DialogTitle>
                                        <DialogDescription>
                                            Choose whether to upload a new business logo or add images to your gallery.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4 py-4">
                                        <RadioGroup value={uploadType} onValueChange={(value: 'logo' | 'gallery') => setUploadType(value)}>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="logo" id="r1" />
                                                <Label htmlFor="r1">Business Logo (replaces current one)</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="gallery" id="r2" />
                                                <Label htmlFor="r2">Gallery Images</Label>
                                            </div>
                                        </RadioGroup>
                                        <Input
                                            id="picture"
                                            type="file"
                                            ref={fileInputRef}
                                            multiple={uploadType === 'gallery'}
                                            accept="image/*"
                                            onChange={handleFileSelection}
                                            className="hidden"
                                        />
                                        <Button onClick={() => fileInputRef.current?.click()} className="w-full">
                                            <FileImage className="mr-2 h-4 w-4" />
                                            Choose File(s)
                                        </Button>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </div>

                         {currentUploads.length > 0 && (
                            <div className="mb-6 space-y-2">
                                <h4 className="font-medium">Current Uploads</h4>
                                {currentUploads.map(upload => (
                                    <div key={upload.file.name} className="border p-4 rounded-lg">
                                        <div className="flex justify-between items-center">
                                            <p className="text-sm font-medium truncate w-40">{upload.file.name}</p>
                                            {upload.status === 'error' ? (
                                                <AlertCircle className="h-5 w-5 text-destructive" />
                                            ) : upload.status === 'success' ? (
                                                <Check className="h-5 w-5 text-green-500" />
                                            ) : (
                                                <p className="text-sm text-muted-foreground">{Math.round(upload.progress)}%</p>
                                            )}
                                        </div>
                                        {upload.status === 'error' ? (
                                            <p className="text-xs text-destructive mt-1">{upload.error}</p>
                                        ) : (
                                            <Progress value={upload.progress} className="w-full mt-2 h-2" />
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}

                        {allImages.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                {allImages.map((image) => (
                                    <Card key={image.url} className="overflow-hidden">
                                        <div className="relative h-48 w-full">
                                            <ImageWithFallback src={image.url} alt={image.isLogo ? "Business Logo" : `Gallery Image`} fill className="object-cover" />
                                            <div className="absolute top-2 right-2 flex items-center gap-1">
                                                {image.isLogo && <Badge variant="secondary">Logo</Badge>}
                                                <Badge variant={getStatusVariant(image.status)}>{image.status}</Badge>
                                            </div>
                                        </div>
                                        <CardFooter className="p-2 flex justify-end">
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setImageToDelete(image)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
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
