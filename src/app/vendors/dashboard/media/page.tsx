'use client';

import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, updateDoc, setDoc, serverTimestamp, collection, deleteDoc } from 'firebase/firestore';
import { ref, getDownloadURL, uploadBytesResumable, deleteObject } from 'firebase/storage';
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
import { useState, useRef } from 'react';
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

    const [imageToDelete, setImageToDelete] = useState<VendorImage & { isLogo?: boolean, id?: string } | null>(null);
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

    const handleFileSelection = async (event: React.ChangeEvent<HTMLInputElement>) => {
        if (!event.target.files || event.target.files.length === 0 || !user || !storage || !firestore) return;

        const files = Array.from(event.target.files);
        setIsUploadDialogOpen(false);

        if (uploadType === 'logo' && files.length > 1) {
            toast({ variant: 'destructive', title: 'Single File Only', description: 'You can only upload one file for the logo.' });
            return;
        }

        // Process files sequentially to ensure stability and clear state tracking
        for (const file of files) {
            const timestamp = Date.now();
            const random = Math.floor(Math.random() * 1000);
            const imageId = `${timestamp}-${random}-${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
            const storagePath = uploadType === 'logo' 
                ? `vendors/${user.uid}/logo/${imageId}` 
                : `vendors/${user.uid}/gallery/${imageId}`;
            
            const storageRef = ref(storage, storagePath);
            const uploadTask = uploadBytesResumable(storageRef, file);

            setUploads(prev => ({
                ...prev,
                [imageId]: { file, progress: 0, error: null, downloadURL: null, status: 'uploading' }
            }));

            // Use a promise to track individual task completion
            const uploadPromise = new Promise<string>((resolve, reject) => {
                uploadTask.on('state_changed',
                    (snapshot) => {
                        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                        setUploads(prev => ({
                            ...prev,
                            [imageId]: { ...prev[imageId], progress, status: 'uploading' }
                        }));
                    },
                    (error) => {
                        console.error("Storage upload error:", error);
                        reject(error);
                    },
                    async () => {
                        try {
                            const url = await getDownloadURL(storageRef);
                            resolve(url);
                        } catch (urlError) {
                            reject(urlError);
                        }
                    }
                );
            });

            try {
                const downloadURL = await uploadPromise;
                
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
                
                toast({ title: 'Upload successful!', description: `${file.name} is now pending approval.` });

            } catch (error: any) {
                console.error("Full upload process error:", error);
                setUploads(prev => ({
                    ...prev,
                    [imageId]: { ...prev[imageId], error: error.message || 'Upload failed', status: 'error' }
                }));
                toast({ variant: "destructive", title: `Error: ${file.name}`, description: "The upload could not be finished. Please check your connection." });
            }
        }
    };
    
    const handleImageDelete = async () => {
        if (!vendorDocRef || !vendorData || !imageToDelete || !storage) return;
        
        try {
            // Delete from storage first
            const imageRef = ref(storage, imageToDelete.url);
            await deleteObject(imageRef);

            // Then delete from firestore
            if (imageToDelete.isLogo) {
                await updateDoc(vendorDocRef, { businessLogo: null });
            } else if (imageToDelete.id) {
                const imageDocRef = doc(galleryCollectionRef!, imageToDelete.id);
                await deleteDoc(imageDocRef);
            }
            
            toast({ title: 'Image Deleted' });
        } catch (error) {
            console.error("Error deleting image:", error);
            toast({ variant: "destructive", title: "Error", description: "Could not delete image. It may have already been removed." });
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

    const currentUploads = Object.values(uploads).filter(u => u.status === 'uploading' || u.status === 'error');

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
                            Upload and manage your business media. New uploads require admin approval before being visible to the public.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex justify-end mb-6">
                            <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button disabled={Object.values(uploads).some(u => u.status === 'uploading')}>
                                        <Upload className="mr-2 h-4 w-4" />
                                        Upload New Media
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Upload Media</DialogTitle>
                                        <DialogDescription>
                                            Choose to upload a business logo or add to your project gallery.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4 py-4">
                                        <RadioGroup value={uploadType} onValueChange={(value: 'logo' | 'gallery') => setUploadType(value)}>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="logo" id="r1" />
                                                <Label htmlFor="r1">Business Logo</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="gallery" id="r2" />
                                                <Label htmlFor="r2">Gallery Photos</Label>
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
                                            Select {uploadType === 'logo' ? 'File' : 'Files'}
                                        </Button>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </div>

                         {currentUploads.length > 0 && (
                            <div className="mb-6 space-y-3">
                                <h4 className="font-medium text-sm">Active Uploads</h4>
                                {currentUploads.map(upload => (
                                    <div key={upload.file.name} className="bg-muted/50 border p-3 rounded-lg">
                                        <div className="flex justify-between items-center mb-2">
                                            <p className="text-xs font-medium truncate flex-1 mr-4">{upload.file.name}</p>
                                            {upload.status === 'error' ? (
                                                <div className="flex items-center text-destructive text-xs gap-1">
                                                    <AlertCircle className="h-3 w-3" /> Failed
                                                </div>
                                            ) : (
                                                <p className="text-xs text-muted-foreground">{Math.round(upload.progress)}%</p>
                                            )}
                                        </div>
                                        {upload.status === 'error' ? (
                                            <p className="text-[10px] text-destructive italic">{upload.error}</p>
                                        ) : (
                                            <Progress value={upload.progress} className="h-1.5" />
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}

                        {allImages.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                {allImages.map((image) => (
                                    <Card key={image.url} className="overflow-hidden group">
                                        <div className="relative h-48 w-full">
                                            <ImageWithFallback src={image.url} alt="Vendor Work" fill className="object-cover" />
                                            <div className="absolute top-2 left-2 flex items-center gap-1">
                                                {image.isLogo && <Badge variant="secondary" className="shadow-sm">Logo</Badge>}
                                                <Badge variant={getStatusVariant(image.status)} className="shadow-sm">{image.status}</Badge>
                                            </div>
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <Button variant="destructive" size="sm" onClick={() => setImageToDelete(image)}>
                                                    <Trash2 className="h-4 w-4 mr-2" /> Delete
                                                </Button>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 border-2 border-dashed rounded-xl bg-muted/10">
                                <Image className="mx-auto h-12 w-12 text-muted-foreground opacity-20 mb-4" />
                                <h3 className="text-lg font-semibold text-muted-foreground">No Media Found</h3>
                                <p className="text-sm text-muted-foreground max-w-xs mx-auto">Upload your best work to show potential customers what you can do.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <AlertDialog open={!!imageToDelete} onOpenChange={(open) => !open && setImageToDelete(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Media?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently remove the image from your profile and our servers.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleImageDelete} className="bg-destructive hover:bg-destructive/90">
                            Delete Permanently
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
