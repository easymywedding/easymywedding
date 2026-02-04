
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
import { Image as ImageIcon, Upload, Trash2, FileImage, AlertCircle } from 'lucide-react';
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

        for (const file of files) {
            const timestamp = Date.now();
            const random = Math.random().toString(36).substring(7);
            const imageId = `${timestamp}-${random}`;
            const storagePath = uploadType === 'logo' 
                ? `vendors/${user.uid}/logo/${imageId}` 
                : `vendors/${user.uid}/gallery/${imageId}`;
            
            const storageRef = ref(storage, storagePath);
            const uploadTask = uploadBytesResumable(storageRef, file);

            setUploads(prev => ({
                ...prev,
                [imageId]: { file, progress: 0, error: null, downloadURL: null, status: 'uploading' }
            }));

            await new Promise<void>((resolve) => {
                uploadTask.on('state_changed',
                    (snapshot) => {
                        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                        setUploads(prev => ({
                            ...prev,
                            [imageId]: { ...prev[imageId], progress }
                        }));
                    },
                    (error) => {
                        console.error("Upload error:", error);
                        setUploads(prev => ({
                            ...prev,
                            [imageId]: { ...prev[imageId], error: error.message, status: 'error' }
                        }));
                        resolve();
                    },
                    async () => {
                        const downloadURL = await getDownloadURL(storageRef);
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
                        resolve();
                    }
                );
            });
        }
        toast({ title: 'Upload complete!', description: 'Your media is now pending admin approval.' });
    };
    
    const handleImageDelete = async () => {
        if (!vendorDocRef || !vendorData || !imageToDelete || !storage) return;
        
        try {
            const imageRef = ref(storage, imageToDelete.url);
            await deleteObject(imageRef).catch(e => console.warn("Storage item missing:", e));

            if (imageToDelete.isLogo) {
                await updateDoc(vendorDocRef, { businessLogo: null });
            } else if (imageToDelete.id) {
                const imageDocRef = doc(galleryCollectionRef!, imageToDelete.id);
                await deleteDoc(imageDocRef);
            }
            toast({ title: 'Deleted successfully' });
        } catch (error) {
            console.error(error);
            toast({ variant: "destructive", title: "Error", description: "Failed to delete item." });
        } finally {
            setImageToDelete(null);
        }
    };

    if (isUserLoading || isVendorLoading || isGalleryLoading) {
        return <div className="container py-12"><Skeleton className="h-96 w-full" /></div>;
    }

    if (!user || !vendorData) return null;

    const allImages: (VendorImage & { isLogo?: boolean, id?: string })[] = [
        ...(vendorData.businessLogo ? [{...vendorData.businessLogo, isLogo: true}] : []),
        ...(galleryData || []).map(img => ({...img, isLogo: false}))
    ];

    return (
        <div className="container py-12 md:py-16">
            <div className="mb-8"><Button variant="outline" asChild><Link href="/vendors/dashboard">Back to Dashboard</Link></Button></div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">Gallery Management</CardTitle>
                    <CardDescription>Upload your portfolio images and business logo here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-end mb-6">
                        <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
                            <DialogTrigger asChild><Button><Upload className="mr-2 h-4 w-4" /> Add Media</Button></DialogTrigger>
                            <DialogContent>
                                <DialogHeader><DialogTitle>Select Upload Type</DialogTitle></DialogHeader>
                                <div className="space-y-6 py-4">
                                    <RadioGroup value={uploadType} onValueChange={(v: 'logo' | 'gallery') => setUploadType(v)}>
                                        <div className="flex items-center space-x-2"><RadioGroupItem value="logo" id="l1" /><Label htmlFor="l1">Logo</Label></div>
                                        <div className="flex items-center space-x-2"><RadioGroupItem value="gallery" id="l2" /><Label htmlFor="l2">Gallery</Label></div>
                                    </RadioGroup>
                                    <Input type="file" multiple={uploadType === 'gallery'} accept="image/*" onChange={handleFileSelection} />
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {allImages.map((image) => (
                            <div key={image.url} className="relative aspect-square rounded-lg overflow-hidden group">
                                <ImageWithFallback src={image.url} alt="Work" fill className="object-cover" />
                                <div className="absolute top-2 left-2 flex gap-1">
                                    {image.isLogo && <Badge>Logo</Badge>}
                                    <Badge variant={getStatusVariant(image.status)}>{image.status}</Badge>
                                </div>
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                    <Button variant="destructive" size="sm" onClick={() => setImageToDelete(image)}><Trash2 className="h-4 w-4" /></Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <AlertDialog open={!!imageToDelete} onOpenChange={(o) => !o && setImageToDelete(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader><AlertDialogTitle>Confirm Delete</AlertDialogTitle><AlertDialogDescription>This action is irreversible.</AlertDialogDescription></AlertDialogHeader>
                    <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={handleImageDelete} className="bg-destructive">Delete</AlertDialogAction></AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
