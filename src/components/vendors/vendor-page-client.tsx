
'use client';
import type { Vendor, UserProfile, Review, BookingRequest, VendorPlan } from '@/lib/types';
import Link from 'link';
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
import { doc, setDoc, updateDoc, arrayUnion, arrayRemove, collection, addDoc, serverTimestamp, query, where, getDocs, increment } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { ReviewForm } from '@/components/review-form';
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
import { AdDisplay } from '../ads/ad-display';

const INITIAL_VISIBLE_PHOTOS = 8;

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

  const [isFavorite, setIsFavorite] = useState(false);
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
    if (userData?.favoriteVendorIds && vendor?.id) {
      setIsFavorite(userData.favoriteVendorIds.includes(vendor.id));
    } else {
      setIsFavorite(false);
    }
  }, [userData, vendor?.id]);

  const handleFavoriteToggle = async () => {
    if (!user) {
      setShowLoginDialog(true);
      return;
    }
    if (!userDocRef || !vendor) return;

    try {
      if (isFavorite) {
        await updateDoc(userDocRef, { favoriteVendorIds: arrayRemove(vendor.id) });
        toast({ title: 'Removed from favorites' });
      } else {
        await updateDoc(userDocRef, { favoriteVendorIds: arrayUnion(vendor.id) });
        toast({ title: 'Added to favorites!' });
      }
    } catch (error) {
      console.error("Error updating favorites:", error);
      toast({ variant: 'destructive', title: 'Could not update favorites.' });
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

  const handleReviewClick = async () => {
    if (!user) {
        setShowReviewInfoDialog(true);
        return;
    }

    const requestsQuery = query(
        collection(firestore, 'bookingRequests'),
        where('customerId', '==', user.uid),
        where('vendorId', '==', vendor.id),
        where('status', '==', 'confirmed')
    );
    
    const querySnapshot = await getDocs(requestsQuery);
    
    if (querySnapshot.empty) {
        setShowReviewInfoDialog(true);
    } else {
        setShowReviewDialog(true);
    }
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
  
  if (!vendor) {
      return null;
  }
  
  return (
    <>
      <AdDisplay type="vendor_page" category={vendor.category} />
      <div className="container py-8 md:py-16">
         <header className="mb-6 md:mb-8">
          <h1 className="font-headline text-3xl md:text-5xl font-bold text-primary">
            {vendor.businessName}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm md:text-base text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-accent" fill="hsl(var(--accent))" />
              <span className="font-semibold">{vendor.rating || 0}</span>
              <span className="text-xs md:text-sm">({vendor.reviewsData?.length || vendor.reviews || 0} reviews)</span>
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

         <div className="mb-6 md:mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <Link href={`/vendors/${vendor.categorySlug}`} className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to {vendor.service}
            </Link>
            <div className="flex items-center gap-2 w-full sm:w-auto">
                 <Button variant={isFavorite ? "secondary" : "outline"} className="flex-1 sm:flex-none" onClick={handleFavoriteToggle}>
                    <Heart className={cn("mr-2 h-4 w-4", isFavorite && "fill-current text-pink-500")} />
                    {isFavorite ? 'Favorited' : 'Favorite'}
                 </Button>
                 <Button className="flex-1 sm:flex-none" onClick={() => user ? setIsBookingDialogOpen(true) : setShowLoginDialog(true)}>Request to Book</Button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            <div className="lg:col-span-2 space-y-8 md:space-y-12">
                <section>
                    <h2 className="font-headline text-2xl md:text-3xl font-bold mb-4 md:mb-6">Gallery</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                        {approvedImages.slice(0, visiblePhotos).map((image, index) => (
                            <div key={image.url} className="relative aspect-square overflow-hidden rounded-lg shadow-sm cursor-pointer" onClick={() => openLightbox(index)}>
                                <ImageWithFallback src={image.url} alt={`${vendor.businessName} gallery image ${index + 1}`} fill className="object-cover transition-transform duration-300 hover:scale-105" sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw" />
                            </div>
                        ))}
                    </div>
                    {visiblePhotos < approvedImages.length && <div className="mt-6 md:mt-8 text-center"><Button onClick={showMorePhotos} variant="outline" size="sm">View More Photos</Button></div>}
                </section>
                <Separator />
                <section>
                    <h2 className="font-headline text-2xl md:text-3xl font-bold mb-3 md:mb-4">About {vendor.businessName}</h2>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{vendor.about}</p>
                </section>
                <Separator />
                {vendor.plans && vendor.plans.length > 0 && (
                    <section>
                        <h2 className="font-headline text-2xl md:text-3xl font-bold mb-6 text-center">Packages & Pricing</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 max-w-4xl mx-auto">
                            {vendor.plans.map((plan) => (
                                <Card key={plan.name} className="flex flex-col shadow-sm">
                                    <CardHeader className="p-4 md:p-6"><CardTitle className="font-headline text-xl md:text-2xl text-primary">{plan.name}</CardTitle></CardHeader>
                                    <CardContent className="flex-grow p-4 md:p-6 pt-0 md:pt-0">
                                        <p className="text-2xl md:text-3xl font-bold mb-4">₹{plan.price}</p>
                                        <ul className="space-y-2 md:space-y-3">
                                            {plan.features.map((feature, i) => (
                                                <li key={i} className="flex items-start gap-2.5 md:gap-3">
                                                    <Check className="w-4 h-4 md:w-5 md:h-5 text-green-500 mt-0.5 shrink-0" />
                                                    <span className="text-xs md:text-sm text-muted-foreground">{feature}</span>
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
                    <h2 className="font-headline text-2xl md:text-3xl font-bold mb-4 md:mb-6">What Customers Say</h2>
                    <Carousel opts={{ align: "start", loop: true }} className="w-full">
                        <CarouselContent>
                        {vendor.reviewsData.filter(r => r.status === 'approved').map((review) => {
                            const avatarImg = getImageById(review.avatarId);
                            return (
                            <CarouselItem key={review.id} className="basis-full md:basis-1/2">
                            <div className="p-1 h-full">
                                <Card className="h-full flex flex-col justify-between group shadow-sm">
                                <CardContent className="p-4 md:p-6 relative">
                                    {isAdmin && (
                                        <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100" onClick={() => setReviewToDelete(review)}>
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    )}
                                    <div className="flex items-center mb-3 md:mb-4">
                                    <Avatar className="h-10 w-10 md:h-12 md:w-12 mr-3 md:mr-4">
                                        {avatarImg && <ImageWithFallback src={avatarImg.imageUrl} alt={review.name} data-ai-hint={avatarImg.imageHint} fill sizes="48px" />}
                                        <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <CardTitle className="text-base md:text-lg">{review.name}</CardTitle>
                                        <div className="flex items-center">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Star key={i} className={`h-3 w-3 md:h-4 md:w-4 ${i < review.rating ? 'text-accent fill-accent' : 'text-muted-foreground/50'}`} />
                                        ))}
                                        </div>
                                    </div>
                                    </div>
                                    <p className="text-xs md:text-sm text-muted-foreground italic">"{review.review}"</p>
                                </CardContent>
                                </Card>
                            </div>
                            </CarouselItem>
                        )})}
                        </CarouselContent>
                        <div className="hidden sm:block">
                            <CarouselPrevious className="-left-12" />
                            <CarouselNext className="-right-12" />
                        </div>
                    </Carousel>
                </section>
                </>
                )}
            </div>

            <aside className="lg:col-span-1 space-y-6 md:space-y-8">
                <div className="sticky top-24 space-y-6 md:space-y-8">
                    <Card className="shadow-md">
                        <CardHeader className="p-4 md:p-6"><CardTitle className="font-headline text-xl md:text-2xl">Contact Details</CardTitle></CardHeader>
                        <CardContent className="p-4 md:p-6 pt-0 md:pt-0 space-y-3 md:space-y-4">
                            <Button asChild className="w-full text-sm md:text-base" variant="secondary"><a href={`mailto:${vendor.emailId}`}><Mail className="mr-2 h-4 w-4" /> Send Inquiry</a></Button>
                            {vendor.whatsapp && <Button asChild variant="secondary" className="w-full bg-green-500 hover:bg-green-600 text-white text-sm md:text-base"><a href={`https://wa.me/${vendor.whatsapp}`} target="_blank" rel="noopener noreferrer"><MessageCircle className="mr-2 h-4 w-4" /> Chat on WhatsApp</a></Button>}
                            {vendor.instagram && <Button asChild variant="secondary" className="w-full bg-gradient-to-r from-pink-500 to-yellow-500 text-white hover:opacity-90 text-sm md:text-base"><a href={`https://instagram.com/${vendor.instagram}`} target="_blank" rel="noopener noreferrer"><Instagram className="mr-2 h-4 w-4" /> Instagram</a></Button>}
                        </CardContent>
                    </Card>

                    <Card className="shadow-sm">
                        <CardHeader className="p-4 md:p-6">
                            <CardTitle className='font-headline text-xl md:text-2xl'>Write a Review</CardTitle>
                            <CardDescription className="text-xs md:text-sm">Share your experience with the community.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                            <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
                                <Button className='w-full text-sm md:text-base' onClick={handleReviewClick} variant="outline"><Edit className='mr-2 h-4 w-4'/> Write Review</Button>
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

        <Separator className="my-8 md:my-12" />

        {similarVendors && similarVendors.length > 0 && (
            <section>
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headline text-2xl md:text-4xl font-bold">
                    Similar Vendors
                    </h2>
                    <p className="mt-2 text-muted-foreground text-sm md:text-lg">
                    Explore other professionals in {vendor.service?.toLowerCase()}.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mt-8 md:mt-12">
                    {similarVendors.map((similarVendor) => (
                        <VendorCard key={similarVendor.id} vendor={similarVendor} />
                    ))}
                </div>
            </section>
        )}
      </div>

       <Dialog open={isLightboxOpen} onOpenChange={setIsLightboxOpen}>
            <DialogContent className="max-w-5xl h-[90vh] p-0 border-0 bg-transparent flex flex-col items-center justify-center shadow-none">
                <div className="relative w-full h-full flex items-center justify-center">
                    <ImageWithFallback src={approvedImages[selectedImageIndex]?.url || ''} alt={`${vendor.businessName} gallery image ${selectedImageIndex + 1}`} fill className="object-contain" />
                </div>
                <Button variant="ghost" size="icon" className="absolute left-2 top-1/2 -translate-y-1/2 h-10 w-10 md:h-12 md:w-12 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white" onClick={(e) => { e.stopPropagation(); goToPreviousImage(); }}><ChevronLeft className="h-6 w-6 md:h-8 md:w-8" /></Button>
                <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 md:h-12 md:w-12 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white" onClick={(e) => { e.stopPropagation(); goToNextImage(); }}><ChevronRight className="h-6 w-6 md:h-8 md:w-8" /></Button>
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-10 w-10 md:h-12 md:w-12 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white" onClick={(e) => { e.stopPropagation(); closeLightbox(); }}><X className="h-6 w-6 md:h-8 md:w-8" /></Button>
            </DialogContent>
        </Dialog>
        
        <Dialog open={isBookingDialogOpen} onOpenChange={setIsBookingDialogOpen}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Request to Book</DialogTitle>
                    <DialogDescription className="text-xs">
                        Select date and package. Vendor will confirm availability.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-2 space-y-4">
                    <div className="space-y-1">
                        <p className="font-medium text-sm">Select Event Date</p>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={'outline'}
                                className={cn(
                                    'w-full justify-start text-left font-normal text-sm',
                                    !bookingDate && 'text-muted-foreground'
                                )}
                                >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {bookingDate ? bookingDate.toLocaleDateString() : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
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
                     <div className="space-y-1">
                         <p className="font-medium text-sm">Select a Package</p>
                        <Select onValueChange={setSelectedPlan} value={selectedPlan}>
                            <SelectTrigger className="text-sm">
                                <SelectValue placeholder="Choose a package" />
                            </SelectTrigger>
                            <SelectContent>
                                {vendor.plans?.map((plan: VendorPlan) => (
                                    <SelectItem key={plan.name} value={plan.name}>{plan.name} - ₹{plan.price}</SelectItem>
                                ))}
                                <SelectItem value="custom">Contact vendor for custom plan</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter className="flex-row gap-2 mt-4">
                    <Button variant="outline" className="flex-1" onClick={() => setIsBookingDialogOpen(false)}>Cancel</Button>
                    <Button className="flex-1" onClick={handleBookingRequest}>Send Request</Button>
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
              <AlertDialogHeader>
                <AlertDialogTitle>Review Requirement</AlertDialogTitle>
                <AlertDialogDescription>{user ? "To leave a review, you must have a confirmed 'Booked' status with this vendor." : "To leave a review, you must first log in and have a confirmed booking."}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => { if (!user) router.push('/login'); setShowReviewInfoDialog(false); }}>{user ? "Got it" : "Login"}</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>


        <AlertDialog open={!!reviewToDelete} onOpenChange={(open) => !open && setReviewToDelete(null)}>
            <AlertDialogContent>
              <AlertDialogHeader><AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle><AlertDialogDescription>This will permanently delete the review. This cannot be undone.</AlertDialogDescription></AlertDialogHeader>
              <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={handleDeleteReview} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction></AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </>
  );
}
