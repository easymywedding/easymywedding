
'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase, useStorage } from '@/firebase';
import { doc, updateDoc, arrayUnion, serverTimestamp } from 'firebase/firestore';
import { ref, getDownloadURL, uploadBytesResumable, type UploadTask } from 'firebase/storage';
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

const getStatusVariant = (status: VendorImage['status']) => {
    switch (status) {
        case 'approved': return 'default';
        case 'pending': return 'secondary';
        case 'rejected': return 'destructive';
        default: return 'outline';
    }
}

interface UploadProgressItemProps {
  file: File;
  onUploadComplete: (file: File, downloadURL: string) => void;
  onUploadError: (file: File, error: Error) => void;
}

function UploadProgressItem({ file, onUploadComplete, onUploadError }: UploadProgressItemProps) {
  const { user } = useUser();
  const storage = useStorage();
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<Error | null>(null);
  const [uploadTask, setUploadTask] = useState<UploadTask | null>(null);

  useEffect(() => {
    if (!user || !storage || !file) return;

    const imageId = `${Date.now()}-${file.name}`;
    const storageRef = ref(storage, `vendors/${user.uid}/${imageId}`);
    const task = uploadBytesResumable(storageRef, file);
    setUploadTask(task);

    const unsubscribe = task.on('state_changed',
      (snapshot) => {
        // Progress function
        const currentProgress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setProgress(currentProgress);
      },
      (uploadError) => {
        // Error function
        console.error("Upload error in listener:", uploadError);
        setError(uploadError);
        onUploadError(file, uploadError);
      },
      async () => {
        // Completion function
        try {
          const downloadURL = await getDownloadURL(task.snapshot.ref);
          onUploadComplete(file, downloadURL);
        } catch (urlError) {
            console.error("Get Download URL error:", urlError);
            setError(urlError as Error);
            onUploadError(file, urlError as Error);
        }
      }
    );

    return () => {
      unsubscribe();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file, user, storage]); 

  return (
    <div className="border p-4 rounded-lg">
      <div className="flex justify-between items-center">
        <p className="text-sm font-medium truncate w-40">{file.name}</p>
        {error ? (
          <AlertCircle className="h-5 w-5 text-destructive" />
        ) : progress === 100 ? (
          <Check className="h-5 w-5 text-green-500" />
        ) : (
          <Loader2 className="h-5 w-5 animate-spin" />
        )}
      </div>
      {error ? (
        <p className="text-xs text-destructive mt-1">{error.message}</p>
      ) : (
        <Progress value={progress} className="w-full mt-2 h-2" />
      )}
    </div>
  );
}


export default function VendorMediaDashboardPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();
    const router = useRouter();
    const { toast } = useToast();

    const [imageToDelete, setImageToDelete] = useState<VendorImage | null>(null);
    const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
    
    const [uploadType, setUploadType] = useState<'logo' | 'gallery'>('gallery');
    const [pendingFiles, setPendingFiles] = useState<File[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const vendorDocRef = useMemoFirebase(
        () => (user ? doc(firestore, 'vendors', user.uid) : null),
        [user, firestore]
    );

    const { data: vendorData, isLoading: isVendorLoading } = useDoc<Vendor>(vendorDocRef);
    
    const handleFileSelection = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            const files = Array.from(event.target.files);
            if (uploadType === 'logo' && files.length > 1) {
                toast({ variant: 'destructive', title: 'Single File Only', description: 'You can only upload one file for the logo.' });
                return;
            }
            setPendingFiles(prev => [...prev, ...files]);
            setIsUploadDialogOpen(false); // Close dialog to show progress list
        }
    };

    const handleUploadComplete = useCallback(async (file: File, downloadURL: string) => {
        const newImage: VendorImage = {
            url: downloadURL,
            status: 'pending' as const,
            uploadDate: serverTimestamp(),
        };

        if (!vendorDocRef) return;

        try {
            if (uploadType === 'logo') {
                await updateDoc(vendorDocRef, { businessLogo: newImage });
                toast({ title: 'Logo uploaded!', description: 'Your new logo is pending approval.' });
            } else {
                await updateDoc(vendorDocRef, { galleryImages: arrayUnion(newImage) });
                toast({ title: 'Image uploaded!', description: 'Your new image is pending approval.' });
            }
        } catch (error) {
            console.error("Firestore update error:", error);
            toast({ variant: 'destructive', title: 'Database Error', description: 'Could not save the uploaded image.' });
        } finally {
            setPendingFiles(prev => prev.filter(f => f.name !== file.name));
        }
    }, [vendorDocRef, uploadType, toast]);
    
    const handleUploadError = useCallback((file: File, error: Error) => {
        console.error(`Upload error for ${file.name}:`, error);
        toast({
            variant: 'destructive',
            title: `Upload Failed: ${file.name}`,
            description: "Please check your connection and try again. Ensure you are logged in.",
        });
        // Optionally remove the file from pending after a delay
        setTimeout(() => {
            setPendingFiles(prev => prev.filter(f => f.name !== file.name));
        }, 5000);
    }, [toast]);
    
    const handleCancelUpload = (file: File) => {
        setPendingFiles(prev => prev.filter(f => f.name !== file.name));
    }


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
                            <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button disabled={pendingFiles.length > 0}>
                                        {pendingFiles.length > 0 ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                                        {pendingFiles.length > 0 ? 'Uploading...' : 'Upload New Images'}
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

                         {pendingFiles.length > 0 && (
                            <div className="mb-6 space-y-2">
                                <h4 className="font-medium">Current Uploads</h4>
                                {pendingFiles.map(file => (
                                    <UploadProgressItem 
                                        key={file.name + file.lastModified} 
                                        file={file} 
                                        onUploadComplete={handleUploadComplete}
                                        onUploadError={handleUploadError}
                                    />
                                ))}
                            </div>
                        )}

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
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setImageToDelete(image)}>
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            This will permanently delete the image. This action cannot be undone.
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel onClick={() => setImageToDelete(null)}>Cancel</AlertDialogCancel>
                                                        <AlertDialogAction onClick={handleImageDelete} className="bg-destructive hover:bg-destructive/90">
                                                            Confirm Delete
                                                        </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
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
        </>
    );
}
