'use client';

import { useState, useRef } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, setDoc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useStorage } from '@/firebase/provider';
import type { Advertisement, AdType, AdMediaType } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2, Video, Image as ImageIcon, Loader2, Megaphone } from 'lucide-react';
import { vendorCategories } from '@/lib/data';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

export default function AdminAdsPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const storage = useStorage();
  const { toast } = useToast();

  const [isUploading, setIsUploading] = useState(false);
  const [selectedType, setSelectedType] = useState<AdType>('popup');
  const [selectedMediaType, setSelectedMediaType] = useState<AdMediaType>('image');
  const [targetCategory, setTargetCategory] = useState<string>('all');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const adsQuery = useMemoFirebase(() => (
    firestore ? collection(firestore, 'advertisements') : null
  ), [firestore]);

  const { data: ads, isLoading: isAdsLoading } = useCollection<Advertisement>(adsQuery);

  const handleUpload = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!firestore || !storage || !user) return;

    const file = fileInputRef.current?.files?.[0];
    if (!file) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please select a file to upload.' });
      return;
    }

    setIsUploading(true);
    try {
      const adId = doc(collection(firestore, 'advertisements')).id;
      const fileExt = file.name.split('.').pop();
      const storagePath = `ads/${adId}-${Date.now()}.${fileExt}`;
      const storageRef = ref(storage, storagePath);
      
      // Upload file
      await uploadBytes(storageRef, file);
      
      // Get URL
      const downloadURL = await getDownloadURL(storageRef);

      const newAd: Advertisement = {
        id: adId,
        type: selectedType,
        mediaType: selectedMediaType,
        mediaUrl: downloadURL,
        active: true,
        targetCategory: selectedType === 'vendor_page' ? targetCategory : undefined,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await setDoc(doc(firestore, 'advertisements', adId), newAd);
      toast({ title: 'Ad Created', description: 'Your new advertisement is now live.' });
      
      // Reset form
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (error: any) {
      console.error("Ad upload error:", error);
      toast({ 
        variant: 'destructive', 
        title: 'Upload Failed', 
        description: error.message || 'Could not create advertisement. Please try a smaller file.' 
      });
    } finally {
      setIsUploading(false);
    }
  };

  const toggleAdActive = async (adId: string, currentStatus: boolean) => {
    if (!firestore) return;
    try {
      await updateDoc(doc(firestore, 'advertisements', adId), {
        active: !currentStatus,
        updatedAt: serverTimestamp(),
      });
      toast({ title: 'Status Updated' });
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not update status.' });
    }
  };

  const deleteAd = async (ad: Advertisement) => {
    if (!firestore || !storage) return;
    try {
      // Delete from storage if it's a storage URL
      if (ad.mediaUrl.includes('firebasestorage.googleapis.com')) {
        const storageRef = ref(storage, ad.mediaUrl);
        await deleteObject(storageRef).catch(e => console.warn("Storage deletion failed, might be already gone:", e));
      }

      await deleteDoc(doc(firestore, 'advertisements', ad.id));
      toast({ title: 'Ad Deleted' });
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not delete ad.' });
    }
  };

  const renderAdCard = (ad: Advertisement) => (
    <Card key={ad.id} className="overflow-hidden flex flex-col">
      <div className="relative aspect-video bg-muted group">
        {ad.mediaType === 'video' ? (
          <video src={ad.mediaUrl} className="w-full h-full object-cover" muted loop autoPlay playsInline />
        ) : (
          <img src={ad.mediaUrl} alt="Ad" className="w-full h-full object-cover" />
        )}
        <div className="absolute top-2 right-2 flex gap-2">
          <Badge variant={ad.active ? "default" : "secondary"} className="shadow-md">
            {ad.active ? "Active" : "Inactive"}
          </Badge>
        </div>
      </div>
      <CardContent className="p-4 flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{ad.type.replace('_', ' ')}</p>
            <h4 className="font-semibold capitalize">{ad.mediaType} Ad</h4>
          </div>
          <div className="flex items-center gap-2">
            <Switch 
              checked={ad.active} 
              onCheckedChange={() => toggleAdActive(ad.id, ad.active)} 
            />
          </div>
        </div>
        {ad.targetCategory && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
            <Badge variant="outline" className="text-[10px] py-0">{ad.targetCategory}</Badge>
          </div>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0 border-t bg-muted/10">
        <Button variant="ghost" size="sm" className="text-destructive w-full hover:bg-destructive/10" onClick={() => deleteAd(ad)}>
          <Trash2 className="h-4 w-4 mr-2" /> Delete Ad
        </Button>
      </CardFooter>
    </Card>
  );

  return (
    <div className="container py-12 md:py-16">
      <div className="mb-8">
        <Button variant="outline" asChild>
          <Link href="/admin/dashboard">Back to Dashboard</Link>
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold flex items-center gap-4">
            <Megaphone className="w-10 h-10 text-primary" />
            Ad Management
          </h1>
          <p className="text-muted-foreground mt-2">Manage popups, homepage banners, and targeted vendor ads.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Create Ad Section */}
        <Card className="lg:col-span-1 h-fit sticky top-24">
          <CardHeader>
            <CardTitle>Create New Ad</CardTitle>
            <CardDescription>Upload a video or brochure to display on the site.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpload} className="space-y-6">
              <div className="space-y-2">
                <Label>Ad Placement</Label>
                <Select value={selectedType} onValueChange={(v: AdType) => setSelectedType(v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popup">Homepage Popup</SelectItem>
                    <SelectItem value="homepage_sub">Homepage Sub-Ad (Bottom-Right)</SelectItem>
                    <SelectItem value="vendor_page">Vendor Profile Ad (Bottom-Right)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {selectedType === 'vendor_page' && (
                <div className="space-y-2">
                  <Label>Target Category</Label>
                  <Select value={targetCategory} onValueChange={setTargetCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {vendorCategories.map(cat => (
                        <SelectItem key={cat.slug} value={cat.name}>{cat.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="space-y-2">
                <Label>Media Type</Label>
                <div className="flex gap-4">
                  <Button 
                    type="button" 
                    variant={selectedMediaType === 'image' ? 'default' : 'outline'}
                    className="flex-1"
                    onClick={() => setSelectedMediaType('image')}
                  >
                    <ImageIcon className="h-4 w-4 mr-2" /> Image
                  </Button>
                  <Button 
                    type="button" 
                    variant={selectedMediaType === 'video' ? 'default' : 'outline'}
                    className="flex-1"
                    onClick={() => setSelectedMediaType('video')}
                  >
                    <Video className="h-4 w-4 mr-2" /> Video
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ad-media">File (Image or Video)</Label>
                <Input 
                  id="ad-media" 
                  type="file" 
                  ref={fileInputRef} 
                  accept={selectedMediaType === 'image' ? "image/*" : "video/*"} 
                  required 
                />
                <p className="text-[10px] text-muted-foreground">Keep files under 5MB for best performance.</p>
              </div>

              <Button type="submit" className="w-full" disabled={isUploading}>
                {isUploading ? (
                  <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Uploading...</>
                ) : (
                  <><Plus className="h-4 w-4 mr-2" /> Publish Ad</>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Ads List Section */}
        <div className="lg:col-span-2 space-y-8">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="all">All Ads</TabsTrigger>
              <TabsTrigger value="popup">Popup</TabsTrigger>
              <TabsTrigger value="home">Homepage</TabsTrigger>
              <TabsTrigger value="vendor">Vendor Page</TabsTrigger>
            </TabsList>
            
            {isAdsLoading ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : ads && ads.length > 0 ? (
              <>
                <TabsContent value="all" className="grid sm:grid-cols-2 gap-6">
                  {ads.map(renderAdCard)}
                </TabsContent>
                <TabsContent value="popup" className="grid sm:grid-cols-2 gap-6">
                  {ads.filter(a => a.type === 'popup').map(renderAdCard)}
                </TabsContent>
                <TabsContent value="home" className="grid sm:grid-cols-2 gap-6">
                  {ads.filter(a => a.type === 'homepage_sub').map(renderAdCard)}
                </TabsContent>
                <TabsContent value="vendor" className="grid sm:grid-cols-2 gap-6">
                  {ads.filter(a => a.type === 'vendor_page').map(renderAdCard)}
                </TabsContent>
              </>
            ) : (
              <div className="text-center py-20 bg-muted/20 rounded-xl border-2 border-dashed">
                <Megaphone className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-20" />
                <h3 className="text-xl font-semibold text-muted-foreground">No Ads Found</h3>
                <p className="text-muted-foreground">Create your first ad using the panel on the left.</p>
              </div>
            )}
          </Tabs>
        </div>
      </div>
    </div>
  );
}
