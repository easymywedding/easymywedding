
'use client';
import type { Vendor, UserProfile, FavoriteVendor, FavoriteStatus, Review, BookingRequest, VendorPlan } from '@/lib/types';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar as CalendarIcon,
  MessageCircle,
  Instagram,
  Heart,
  Edit,
  Check,
  Hourglass,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
  Mail,
  Star,
  MapPin,
  CheckCircle
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from '@/components/ui/carousel';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { useState, useEffect, useMemo, useCallback } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc, updateDoc, arrayUnion, arrayRemove, collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { ReviewForm } from '@/components/review-form';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from '@/lib/utils';
import ImageWithFallback from '../image-with-fallback';
import { getImageById } from '@/lib/placeholder-images';
import { useRouter } from 'next/navigation';
import { Separator } from '../ui/separator';
import { VendorCard } from '../vendor-card';

const INITIAL_VISIBLE_PHOTOS = 10;

interface VendorPageClientProps {
  vendor: Vendor;
  similarVendors: Vendor[];
}

export function VendorPageClient({ vendor, similarVendors }: VendorPageClientProps) {
  const router = useRouter();
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();

  const userDocRef = useMemoFirebase(() => (user ? doc(firestore, 'users', user.uid) : null), [firestore, user]);
  const { data: userData } = useDoc<UserProfile>(userDocRef);

  const [favoriteStatus, setFavoriteStatus] = useState<FavoriteStatus | null>(null);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [showReviewDialog, setShowReviewDialog] = useState(false);
  const [showReviewInfoDialog, setShowReviewInfoDialog] = useState(false);
  const [reviewToDelete, setReviewToDelete] = useState<Review | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);
  const [bookingDate, setBookingDate] = useState<Date | undefined>();
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>();
  
  const [visiblePhotos, setVisiblePhotos] = useState(INITIAL_VISIBLE_PHOTOS);

  const isAdmin = userData?.role === 'Admin';

  useEffect(() => {
    if (userData?.favoriteVendors && vendor?.id) {
      const favorite = userData.favoriteVendors.find(fav => fav.vendorId === vendor.id);
      setFavoriteStatus(favorite ? favorite.status : null);
    } else {
      setFavoriteStatus(null);
    }
  }, [userData, vendor?.id]);

  const handleStatusChange = async (newStatus: FavoriteStatus | null) => {
    if (!user) {
      setShowLoginDialog(true);
      return;
    }
    if (!userDocRef || !vendor) return;

    try {
      const currentFavorites = userData?.favoriteVendors || [];
      const existingFavorite = currentFavorites.find(v => v.vendorId === vendor.id);

      if (newStatus === null) {
        if (existingFavorite) {
          await updateDoc(userDocRef, { favoriteVendors: arrayRemove(existingFavorite) });
          toast({ title: 'Removed from list.' });
        }
      } else {
        const toastMessages = {
          'Favorited': 'Added to favorites!',
          'Contacted': 'Status updated to Contacted!',
          'Booking Requested': 'Status updated to Booking Requested!',
          'Booked': 'Vendor marked as Booked!'
        };
        if (existingFavorite) {
          const updatedFavorites = currentFavorites.map(fav => fav.vendorId === vendor.id ? { ...fav, status: newStatus } : fav);
          await setDoc(userDocRef, { favoriteVendors: updatedFavorites }, { merge: true });
        } else {
          const favoriteObject: FavoriteVendor = { vendorId: vendor.id, status: newStatus };
          await setDoc(userDocRef, { favoriteVendors: arrayUnion(favoriteObject) }, { merge: true });
        }
        toast({ title: toastMessages[newStatus] });
      }
    } catch (error) {
      console.error("Error updating favorites:", error);
      toast({ variant: 'destructive', title: 'Could not update status.' });
    }
  };
  
const handleBookingRequest = async () => {
    if (!user || !userDocRef) {
      setShowLoginDialog(true);
      return;
    }
    if (!bookingDate || !selectedPlan || !vendor || !firestore) {
      toast({ variant: 'destructive', title: 'Missing Information', description: 'Please select a date and a package.' });
      return;
    }

    try {
      // Check for existing requests for the same vendor on the same day
      const requestsQuery = query(
        collection(firestore, 'bookingRequests'),
        where('customerId', '==', user.uid),
        where('vendorId', '==', vendor.id)
      );
      const querySnapshot = await getDocs(requestsQuery);
      const existingRequest = querySnapshot.docs.find(doc => {
        const data = doc.data();
        return new Date(data.eventDate).toDateString() === bookingDate.toDateString();
      });

      if (existingRequest) {
        toast({
          variant: 'destructive',
          title: 'Request Already Sent',
          description: 'You have already sent a request to this vendor for this date.',
        });
        return;
      }
      
      const planDetails = vendor.plans?.find(p => p.name === selectedPlan);
      const planAmount = planDetails ? parseFloat(planDetails.price.replace(/[^0-9.-]+/g,"")) : 0;

      // 1. Create the booking request document
      const newBookingRef = doc(collection(firestore, 'bookingRequests'));
      await setDoc(newBookingRef, {
        id: newBookingRef.id,
        customerId: user.uid,
        customerName: userData?.brideName ? `${userData.brideName} & ${userData.groomName}` : user.displayName || user.email,
        customerPhone: userData?.phone || '',
        vendorId: vendor.id,
        vendorName: vendor.businessName,
        vendorCategory: vendor.category,
        eventDate: bookingDate.toISOString(),
        selectedPlan: selectedPlan,
        amount: planAmount,
        status: 'pending',
        createdAt: serverTimestamp(),
        customerNotified: false,
        vendorNotified: false,
      });

      toast({ title: 'Booking Request Sent!', description: `Your request has been sent to ${vendor.businessName}.` });
      setIsBookingDialogOpen(false);
      
      // 2. Update the user's favorites list. This is now a separate step.
      try {
        const newStatus: FavoriteStatus = 'Booking Requested';
        const currentFavorites = userData?.favoriteVendors || [];
        const existingFavoriteIndex = currentFavorites.findIndex(v => v.vendorId === vendor.id);

        let updatedFavorites;

        if (existingFavoriteIndex > -1) {
          // Update existing favorite
          updatedFavorites = currentFavorites.map((fav, index) => 
            index === existingFavoriteIndex ? { ...fav, status: newStatus } : fav
          );
        } else {
          // Add new favorite
          const favoriteObject: FavoriteVendor = { vendorId: vendor.id, status: newStatus };
          updatedFavorites = [...currentFavorites, favoriteObject];
        }

        await setDoc(userDocRef, { favoriteVendors: updatedFavorites }, { merge: true });
      } catch (favError) {
        console.error("Could not update favorites list, but booking request was sent.", favError);
        // Optional: toast a warning that the "My Team" page might not be up to date immediately.
      }

    } catch(error) {
        console.error("Error creating booking request:", error);
        toast({ variant: 'destructive', title: 'Booking Failed', description: 'There was an error sending your request.' });
    } finally {
        setBookingDate(undefined);
        setSelectedPlan(undefined);
    }
  };
  
  const approvedImages = useMemo(() => vendor?.galleryImages.filter(img => img.status === 'approved') || [], [vendor]);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => setIsLightboxOpen(false);

  const goToNextImage = useCallback(() => {
    setSelectedImageIndex((prevIndex) => (prevIndex + 1) % approvedImages.length);
  }, [approvedImages.length]);

  const goToPreviousImage = useCallback(() => {
    setSelectedImageIndex((prevIndex) => (prevIndex - 1 + approvedImages.length) % approvedImages.length);
  }, [approvedImages.length]);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      if (e.key === 'ArrowRight') goToNextImage();
      else if (e.key === 'ArrowLeft') goToPreviousImage();
      else if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, goToNextImage, goToPreviousImage]);

  const showMorePhotos = () => {
    setVisiblePhotos(vendor?.galleryImages.length || INITIAL_VISIBLE_PHOTOS);
  };

  const handleReviewSubmit = async (reviewData: { rating: number; review: string }) => {
    if (!user || !vendor) return;

    const newReview: Review = {
        id: `rev_${Date.now()}`,
        userId: user.uid,
        name: userData?.brideName || user.displayName || user.email || 'Anonymous',
        rating: reviewData.rating,
        review: reviewData.review,
        avatarId: 'avatar-1',
        date: new Date().toISOString(),
        status: 'pending',
    };
    
    try {
        const vendorDocRef = doc(firestore, 'vendors', vendor.id);
        await updateDoc(vendorDocRef, { reviewsData: arrayUnion(newReview) });
        toast({ title: 'Review Submitted!', description: 'Thank you for your feedback. It will be reviewed by our team.' });
        setShowReviewDialog(false);
    } catch (error) {
        console.error("Error submitting review:", error);
        toast({ variant: 'destructive', title: 'Could not submit review.' });
    }
  };

  const handleReviewClick = () => {
    if (!user) setShowReviewInfoDialog(true);
    else if (favoriteStatus !== 'Booked') setShowReviewInfoDialog(true);
    else setShowReviewDialog(true);
  };

  const handleDeleteReview = async () => {
    if (!isAdmin || !reviewToDelete || !firestore || !vendor?.reviewsData) return;

    try {
        const vendorDocRef = doc(firestore, 'vendors', vendor.id);
        const updatedReviews = vendor.reviewsData.filter(review => review.id !== reviewToDelete.id);
        await updateDoc(vendorDocRef, { reviewsData: updatedReviews });
        toast({ title: 'Review Deleted' });
    } catch (error) {
        console.error('Error deleting review:', error);
        toast({ variant: 'destructive', title: 'Could not delete the review.' });
    } finally {
        setReviewToDelete(null);
    }
  };
  
  const availabilityModifiers = useMemo(() => {
    if (!vendor?.availability) return {};
    return vendor.availability.reduce((acc, avail) => {
        if (!acc[avail.status]) acc[avail.status] = [];
        acc[avail.status].push(new Date(avail.date));
        return acc;
    }, {} as Record<string, Date[]>);
  }, [vendor]);

  const modifierStyles = {
    booked: { color: 'white', backgroundColor: '#dc2626' },
    limited: { color: 'black', backgroundColor: '#f59e0b' },
  };

  const getStatusButton = () => {
    if (favoriteStatus === 'Booked') return <Button variant="secondary" className="bg-green-600 hover:bg-green-700 text-white"><Check className="mr-2 h-4 w-4" /> Booked</Button>;
    if (favoriteStatus === 'Contacted') return <Button variant="secondary"><MessageCircle className="mr-2 h-4 w-4" /> Contacted</Button>;
    if (favoriteStatus === 'Favorited') return <Button variant="secondary" className="bg-pink-100 text-pink-700 hover:bg-pink-200"><Heart className="mr-2 h-4 w-4 fill-current" /> Favorited</Button>;
    return <Button variant="outline"><Heart className="mr-2 h-4 w-4" /> Add to Favorites</Button>;
  };
  
  if (!vendor) {
      return null;
  }
  
  return (
    <>
      <div className="container py-12 md:py-16">
         <header className="mb-8">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
            {vendor.businessName}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-accent" fill="hsl(var(--accent))" />
              <span className="font-semibold">{vendor.rating || 0}</span>
              <span className="text-sm">({vendor.reviewsData?.length || vendor.reviews || 0} reviews)</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{vendor.city}</span>
            </div>
            {vendor.experience && <div className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4" />
              <span>{vendor.experience} Experience</span>
            </div>}
          </div>
        </header>

         <div className="mb-8 flex justify-between items-center">
            <Link href={`/vendors/${vendor.categorySlug}`} className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to {vendor.service}
            </Link>
            <div className="flex items-center gap-2">
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>{getStatusButton()}</DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuLabel>My Shortlist</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onSelect={() => handleStatusChange('Favorited')} disabled={favoriteStatus === 'Favorited'}><Heart className="mr-2 h-4 w-4" /> Mark as Favorited</DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleStatusChange('Contacted')} disabled={favoriteStatus === 'Contacted'}><MessageCircle className="mr-2 h-4 w-4" /> Mark as Contacted</DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleStatusChange('Booked')} disabled={favoriteStatus === 'Booked'}><Check className="mr-2 h-4 w-4" /> Mark as Booked</DropdownMenuItem>
                        {favoriteStatus && <><DropdownMenuSeparator /><DropdownMenuItem className="text-red-500" onSelect={() => handleStatusChange(null)}>Remove from List</DropdownMenuItem></>}
                    </DropdownMenuContent>
                </DropdownMenu>
                 <Button onClick={() => user ? setIsBookingDialogOpen(true) : setShowLoginDialog(true)}>Request to Book</Button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
                <section>
                    <h2 className="font-headline text-3xl font-bold mb-6">Gallery</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {approvedImages.slice(0, visiblePhotos).map((image, index) => (
                            <div key={image.url} className="relative aspect-square overflow-hidden rounded-lg shadow-md cursor-pointer" onClick={() => openLightbox(index)}>
                                <ImageWithFallback src={image.url} alt={`${vendor.businessName} gallery image ${index + 1}`} fill className="object-cover transition-transform duration-300 hover:scale-105" sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw" />
                            </div>
                        ))}
                    </div>
                    {visiblePhotos < approvedImages.length && <div className="mt-8 text-center"><Button onClick={showMorePhotos} variant="outline">View More</Button></div>}
                </section>
                <Separator />
                <section>
                    <h2 className="font-headline text-3xl font-bold mb-4">About {vendor.businessName}</h2>
                    <p className="text-muted-foreground leading-relaxed">{vendor.about}</p>
                </section>
                <Separator />
                {vendor.plans && vendor.plans.length > 0 && (
                    <section>
                        <h2 className="font-headline text-3xl font-bold mb-6 text-center">Packages & Pricing</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            {vendor.plans.map((plan) => (
                                <Card key={plan.name} className="flex flex-col">
                                    <CardHeader><CardTitle className="font-headline text-2xl text-primary">{plan.name}</CardTitle></CardHeader>
                                    <CardContent className="flex-grow">
                                        <p className="text-3xl font-bold mb-4">₹{plan.price}</p>
                                        <ul className="space-y-3">
                                            {plan.features.map((feature, i) => (
                                                <li key={i} className="flex items-start gap-3">
                                                    <Check className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                                                    <span className="text-muted-foreground">{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </section>
                )}
                {vendor.reviewsData && vendor.reviewsData.length > 0 && (
                <>
                <Separator />
                <section>
                    <h2 className="font-headline text-3xl font-bold mb-6">What Our Customers Say</h2>
                    <Carousel opts={{ align: "start", loop: true }} className="w-full">
                        <CarouselContent>
                        {vendor.reviewsData.filter(r => r.status === 'approved').map((review) => {
                            const avatarImg = getImageById(review.avatarId);
                            return (
                            <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/2">
                            <div className="p-2 h-full">
                                <Card className="h-full flex flex-col justify-between group">
                                <CardContent className="p-6 relative">
                                    {isAdmin && (
                                        <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100" onClick={() => setReviewToDelete(review)}>
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    )}
                                    <div className="flex items-center mb-4">
                                    <Avatar className="h-12 w-12 mr-4">
                                        {avatarImg && <ImageWithFallback src={avatarImg.imageUrl} alt={review.name} data-ai-hint={avatarImg.imageHint} fill sizes="48px" />}
                                        <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <CardTitle className="text-lg">{review.name}</CardTitle>
                                        <div className="flex items-center">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-accent fill-accent' : 'text-muted-foreground/50'}`} />
                                        ))}
                                        </div>
                                    </div>
                                    </div>
                                    <p className="text-muted-foreground italic">"{review.review}"</p>
                                </CardContent>
                                </Card>
                            </div>
                            </CarouselItem>
                        )})}
                        </CarouselContent>
                        <CarouselPrevious className="hidden sm:flex" />
                        <CarouselNext className="hidden sm:flex" />
                    </Carousel>
                </section>
                </>
                )}
            </div>

            <aside className="lg:col-span-1 space-y-8">
                <div className="sticky top-24 space-y-8">
                    <Card className="shadow-lg">
                        <CardHeader><CardTitle className="font-headline text-2xl">Contact Information</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            
                            <Button asChild className="w-full" variant="secondary"><a href={`mailto:${vendor.emailId}`}><Mail className="mr-2 h-4 w-4" /> Send an Inquiry</a></Button>
                            {vendor.whatsapp && <Button asChild variant="secondary" className="w-full bg-green-500 hover:bg-green-600 text-white"><a href={`https://wa.me/${vendor.whatsapp}`} target="_blank" rel="noopener noreferrer"><MessageCircle className="mr-2 h-4 w-4" /> Chat on WhatsApp</a></Button>}
                            {vendor.instagram && <Button asChild variant="secondary" className="w-full bg-gradient-to-r from-pink-500 to-yellow-500 text-white hover:opacity-90"><a href={`https://instagram.com/${vendor.instagram}`} target="_blank" rel="noopener noreferrer"><Instagram className="mr-2 h-4 w-4" /> Follow on Instagram</a></Button>}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className='font-headline text-2xl'>Review this vendor</CardTitle>
                            <CardDescription>Share your experience with the community.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
                                <Button className='w-full' onClick={handleReviewClick} variant="outline"><Edit className='mr-2 h-4 w-4'/> Write a Review</Button>
                                <DialogContent className='sm:max-w-md'>
                                    <DialogHeader><DialogTitle>Review {vendor.businessName}</DialogTitle></DialogHeader>
                                    <ReviewForm onSubmit={handleReviewSubmit} />
                                </DialogContent>
                            </Dialog>
                        </CardContent>
                    </Card>
                </div>
            </aside>
        </div>

        <Separator className="my-12" />

        {similarVendors && similarVendors.length > 0 && (
            <section>
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">
                    Similar Vendors
                    </h2>
                    <p className="mt-4 text-muted-foreground text-lg">
                    Explore other professionals in the {vendor.service?.toLowerCase()} category.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                    {similarVendors.map((similarVendor) => (
                        <VendorCard key={similarVendor.id} vendor={similarVendor} />
                    ))}
                </div>
            </section>
        )}
      </div>

       <Dialog open={isLightboxOpen} onOpenChange={setIsLightboxOpen}>
            <DialogContent className="max-w-5xl h-[90vh] p-0 border-0 bg-transparent flex flex-col items-center justify-center">
                <div className="relative w-full h-full flex items-center justify-center">
                    <ImageWithFallback src={approvedImages[selectedImageIndex]?.url || ''} alt={`${vendor.businessName} gallery image ${selectedImageIndex + 1}`} fill className="object-contain" />
                </div>
                <Button variant="ghost" size="icon" className="absolute left-2 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white" onClick={(e) => { e.stopPropagation(); goToPreviousImage(); }}><ChevronLeft className="h-8 w-8" /></Button>
                <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white" onClick={(e) => { e.stopPropagation(); goToNextImage(); }}><ChevronRight className="h-8 w-8" /></Button>
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-12 w-12 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white" onClick={(e) => { e.stopPropagation(); closeLightbox(); }}><X className="h-8 w-8" /></Button>
            </DialogContent>
        </Dialog>
        
        <Dialog open={isBookingDialogOpen} onOpenChange={setIsBookingDialogOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Request to Book {vendor.businessName}</DialogTitle>
                    <DialogDescription>
                        Select your event date and desired package. The vendor will confirm their availability.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                    <div className="space-y-2">
                        <p className="font-medium text-sm">Select Event Date</p>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={'outline'}
                                className={cn(
                                    'w-full justify-start text-left font-normal',
                                    !bookingDate && 'text-muted-foreground'
                                )}
                                >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {bookingDate ? bookingDate.toLocaleDateString() : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar
                                mode="single"
                                selected={bookingDate}
                                onSelect={setBookingDate}
                                initialFocus
                                modifiers={availabilityModifiers}
                                modifiersStyles={modifierStyles}
                                disabled={(date) => date < new Date() || (availabilityModifiers.booked || []).some(d => d.toDateString() === date.toDateString())}
                                />
                            </PopoverContent>
                        </Popover>
                    </div>
                     <div className="space-y-2">
                         <p className="font-medium text-sm">Select a Package</p>
                        <Select onValueChange={setSelectedPlan} value={selectedPlan}>
                            <SelectTrigger>
                                <SelectValue placeholder="Choose a pricing plan" />
                            </SelectTrigger>
                            <SelectContent>
                                {vendor.plans?.map((plan: VendorPlan) => (
                                    <SelectItem key={plan.name} value={plan.name}>{plan.name} - ₹{plan.price}</SelectItem>
                                ))}
                                <SelectItem value="custom">Customize package with vendor</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setIsBookingDialogOpen(false)}>Cancel</Button>
                    <Button onClick={handleBookingRequest}>Send Request</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        <AlertDialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
            <AlertDialogContent>
              <AlertDialogHeader><AlertDialogTitle>Login Required</AlertDialogTitle><AlertDialogDescription>Please log in to perform this action.</AlertDialogDescription></AlertDialogHeader>
              <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => router.push('/login')}>Login</AlertDialogAction></AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>

        <AlertDialog open={showReviewInfoDialog} onOpenChange={setShowReviewInfoDialog}>
            <AlertDialogContent>
              <AlertDialogHeader><AlertDialogTitle>Review Requirement</AlertDialogTitle><AlertDialogDescription>{user ? "To leave a review, you must have a confirmed 'Booked' status with this vendor." : "To leave a review, you must first log in and have a confirmed 'Booked' status with this vendor."}</AlertDialogDescription></AlertDialogHeader>
              <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => { if (!user) router.push('/login'); setShowReviewInfoDialog(false); }}>{user ? "Got it" : "Login"}</AlertDialogAction></AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>

        <AlertDialog open={!!reviewToDelete} onOpenChange={(open) => !open && setReviewToDelete(null)}>
            <AlertDialogContent>
              <AlertDialogHeader><AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle><AlertDialogDescription>This action will permanently delete the review by {reviewToDelete?.name}. This cannot be undone.</AlertDialogDescription></AlertDialogHeader>
              <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={handleDeleteReview} className="bg-destructive hover:bg-destructive/90">Delete Review</AlertDialogAction></AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </>
  );
}
