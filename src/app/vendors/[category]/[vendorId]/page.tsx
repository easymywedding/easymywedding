
'use client';
import type { Vendor, UserProfile, FavoriteVendor, FavoriteStatus, Review, VendorImage } from '@/lib/types';
import { getImageById } from '@/lib/placeholder-images';
import { notFound, useRouter, useParams } from 'next/navigation';
import ImageWithFallback from '@/components/image-with-fallback';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar as CalendarIcon,
  CheckCircle,
  MapPin,
  MessageCircle,
  Star,
  Mail,
  Instagram,
  Heart,
  Edit,
  Check,
  Hourglass,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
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
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { useState, useEffect, useMemo, useCallback } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, setDoc, updateDoc, arrayUnion, arrayRemove, collection, query, where } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { VendorCard } from '@/components/vendor-card';
import { ReviewForm } from '@/components/review-form';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { DayPicker } from 'react-day-picker';
import { Skeleton } from '@/components/ui/skeleton';

const INITIAL_VISIBLE_PHOTOS = 10;

export default function VendorDetailPage() {
  const params = useParams();
  const vendorId = Array.isArray(params.vendorId) ? params.vendorId[0] : params.vendorId;
  const categorySlug = Array.isArray(params.category) ? params.category[0] : params.category;
  
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

  const vendorDocRef = useMemoFirebase(() => {
    if (!firestore || !vendorId || !categorySlug) return null;
    // This query ensures we only get the vendor if it matches the category slug from the URL
    const q = query(
      collection(firestore, 'vendors'),
      where('__name__', '==', vendorId),
      where('categorySlug', '==', categorySlug)
    );
    // Since we're querying by ID and slug, we can conceptually treat it like a doc ref,
    // but we'll use useCollection and take the first result.
    return q;
  }, [firestore, vendorId, categorySlug]);

  const { data: vendorData, isLoading: isVendorLoading } = useCollection<Vendor>(vendorDocRef);
  const vendor = vendorData?.[0]; // Get the single vendor from the query result

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [firestore, user]
  );
  const { data: userData } = useDoc<UserProfile>(userDocRef);

  const similarVendorsQuery = useMemoFirebase(() => {
    if (!firestore || !vendor) return null;
    return query(
        collection(firestore, 'vendors'), 
        where('categorySlug', '==', vendor.categorySlug),
        where('status', '==', 'Approved'),
        where('id', '!=', vendor.id)
    );
  }, [firestore, vendor]);

  const {data: similarVendors, isLoading: areSimilarVendorsLoading} = useCollection<Vendor>(similarVendorsQuery);
  
  const [favoriteStatus, setFavoriteStatus] = useState<FavoriteStatus | null>(null);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [showReviewDialog, setShowReviewDialog] = useState(false);
  const [showReviewInfoDialog, setShowReviewInfoDialog] = useState(false);
  const [reviewToDelete, setReviewToDelete] = useState<Review | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const isAdmin = userData?.role === 'Admin';
  
  useEffect(() => {
    if (userData && userData.favoriteVendors) {
      const favorite = userData.favoriteVendors.find(fav => fav.vendorId === vendorId);
      setFavoriteStatus(favorite ? favorite.status : null);
    } else {
        setFavoriteStatus(null);
    }
  }, [userData, vendorId]);


  const handleStatusChange = async (newStatus: FavoriteStatus | null) => {
    if (!user) {
      setShowLoginDialog(true);
      return;
    }
    if (!userDocRef) return;

    try {
      const currentFavorites = userData?.favoriteVendors || [];
      const existingFavorite = currentFavorites.find(v => v.vendorId === vendorId);

      if (newStatus === null) { // Removing from favorites
        if (existingFavorite) {
          await updateDoc(userDocRef, {
            favoriteVendors: arrayRemove(existingFavorite),
          });
          toast({ title: 'Removed from list.' });
        }
      } else { // Adding or updating favorite
        const toastMessages = {
            'Favorited': 'Added to favorites!',
            'Contacted': 'Status updated to Contacted!',
            'Booking Requested': 'Booking request sent to vendor!',
            'Booked': 'Vendor marked as Booked!'
        }
        if (existingFavorite) { // Update existing status
          const updatedFavorites = currentFavorites.map(fav =>
            fav.vendorId === vendorId ? { ...fav, status: newStatus } : fav
          );
          await setDoc(userDocRef, { favoriteVendors: updatedFavorites }, { merge: true });
          toast({ title: toastMessages[newStatus] });
        } else { // Add new favorite
          const favoriteObject: FavoriteVendor = { vendorId: vendorId as string, status: newStatus };
          await setDoc(userDocRef, {
              favoriteVendors: arrayUnion(favoriteObject)
          }, { merge: true });
          toast({ title: toastMessages[newStatus] });
        }
      }
    } catch (error) {
      console.error("Error updating favorites:", error);
      toast({ variant: 'destructive', title: 'Could not update status.' });
    }
  };


  const [date, setDate] = useState<Date | undefined>();
  const [visiblePhotos, setVisiblePhotos] = useState(INITIAL_VISIBLE_PHOTOS);
  
  const approvedImages = useMemo(() => vendor?.galleryImages.filter(img => img.status === 'approved') || [], [vendor]);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  const goToNextImage = useCallback(() => {
    setSelectedImageIndex((prevIndex) => (prevIndex + 1) % approvedImages.length);
  }, [approvedImages.length]);

  const goToPreviousImage = useCallback(() => {
    setSelectedImageIndex((prevIndex) => (prevIndex - 1 + approvedImages.length) % approvedImages.length);
  }, [approvedImages.length]);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      if (e.key === 'ArrowRight') {
        goToNextImage();
      } else if (e.key === 'ArrowLeft') {
        goToPreviousImage();
      } else if (e.key === 'Escape') {
        closeLightbox();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen, goToNextImage, goToPreviousImage]);

  const showMorePhotos = () => {
    setVisiblePhotos(vendor?.galleryImages.length || INITIAL_VISIBLE_PHOTOS);
  };

  const handleReviewSubmit = (reviewData: { rating: number; review: string }) => {
    if (!user || !vendor) return;
    
    // This is a simulation. In a real app, you would write this to Firestore.
    // e.g., in a 'reviews' subcollection for the vendor.
    const newReview: Review = {
        id: `rev_${Date.now()}`,
        userId: user.uid,
        name: user.displayName || user.email || 'Anonymous',
        rating: reviewData.rating,
        review: reviewData.review,
        avatarId: 'avatar-1', // Placeholder avatar
        date: new Date().toISOString()
    };
    
    console.log("New Review Submitted:", newReview);
    // vendor.reviewsData.unshift(newReview); // This is only a local update
    
    toast({
      title: 'Review Submitted!',
      description: 'Thank you for your feedback. It will be reviewed by our team.',
    });
    setShowReviewDialog(false);
  };

   const handleReviewClick = () => {
    if (!user) {
      setShowReviewInfoDialog(true);
    } else if (favoriteStatus !== 'Booked') {
      setShowReviewInfoDialog(true);
    } else {
      setShowReviewDialog(true);
    }
  };

  const handleDeleteReview = async () => {
    if (!isAdmin || !reviewToDelete || !firestore || !vendor) return;

    // This is a simulated update. In a real app, you'd update Firestore.
    // Since vendor data is static, we'll just log and mimic the update.
    console.log("Deleting review:", reviewToDelete.id, "from vendor:", vendor.id);

    try {
        // In a real app with dynamic vendor data from Firestore:
        // const vendorDocRef = doc(firestore, 'vendors', vendor.id);
        // const updatedReviews = vendor.reviewsData?.filter(review => review.id !== reviewToDelete.id);
        // await updateDoc(vendorDocRef, { reviewsData: updatedReviews });
        
        // For static data, we manually filter it for the UI
        if(vendor.reviewsData) {
            vendor.reviewsData = vendor.reviewsData.filter(review => review.id !== reviewToDelete.id);
        }

        toast({ title: 'Review Deleted', description: 'The review has been removed.' });
    } catch (error) {
        console.error('Error deleting review:', error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not delete the review.' });
    } finally {
        setReviewToDelete(null);
    }
  };
  
  const availabilityModifiers = useMemo(() => {
    if (!vendor || !vendor.availability) return {};
    return vendor.availability.reduce((acc, avail) => {
        if (!acc[avail.status]) {
            acc[avail.status] = [];
        }
        acc[avail.status].push(new Date(avail.date));
        return acc;
    }, {} as Record<string, Date[]>);
  }, [vendor]);

  const modifierStyles = {
    booked: {
      color: 'white',
      backgroundColor: '#dc2626',
    },
    limited: {
      color: 'black',
      backgroundColor: '#f59e0b',
    },
    // The default available style is now handled by the component's CSS
  };

  const getStatusButton = () => {
    if (favoriteStatus === 'Booked') {
        return <Button variant="secondary" className="bg-green-600 hover:bg-green-700 text-white"><Check className="mr-2 h-4 w-4" /> Booked</Button>;
    }
    if (favoriteStatus === 'Booking Requested') {
        return <Button variant="secondary" className="bg-yellow-500 hover:bg-yellow-600 text-white"><Hourglass className="mr-2 h-4 w-4" /> Requested</Button>;
    }
    if (favoriteStatus === 'Contacted') {
        return <Button variant="secondary"><MessageCircle className="mr-2 h-4 w-4" /> Contacted</Button>;
    }
    if (favoriteStatus === 'Favorited') {
        return <Button variant="secondary" className="bg-pink-100 text-pink-700 hover:bg-pink-200"><Heart className="mr-2 h-4 w-4 fill-current" /> Favorited</Button>;
    }
    return <Button variant="outline"><Heart className="mr-2 h-4 w-4" /> Add to Favorites</Button>;
  }

  if (isVendorLoading) {
    return (
        <div className="container py-12 md:py-16">
            <Skeleton className="h-8 w-48 mb-8" />
            <Skeleton className="h-12 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/2 mb-12" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-12">
                    <Skeleton className="h-96 w-full" />
                    <Skeleton className="h-64 w-full" />
                </div>
                <div className="lg:col-span-1 space-y-8">
                    <Skeleton className="h-80 w-full" />
                    <Skeleton className="h-40 w-full" />
                </div>
            </div>
        </div>
    )
  }

  if ((!vendor && !isVendorLoading) || vendor?.status !== 'Approved') {
    notFound();
  }

  return (
    <>
    <div className="container py-12 md:py-16">
      <div className="mb-8 flex justify-between items-center">
        <Link
          href={`/vendors/${vendor.categorySlug}`}
          className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to {vendor.service}
        </Link>
        
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                {getStatusButton()}
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>Manage Status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => handleStatusChange('Favorited')} disabled={favoriteStatus === 'Favorited'}>
                    <Heart className="mr-2 h-4 w-4" /> Mark as Favorited
                </DropdownMenuItem>
                 <DropdownMenuItem onSelect={() => handleStatusChange('Contacted')} disabled={favoriteStatus === 'Contacted'}>
                    <MessageCircle className="mr-2 h-4 w-4" /> Mark as Contacted
                </DropdownMenuItem>
                 <DropdownMenuItem onSelect={() => handleStatusChange('Booking Requested')} disabled={favoriteStatus === 'Booking Requested' || favoriteStatus === 'Booked'}>
                    <Check className="mr-2 h-4 w-4" /> Request Booking
                </DropdownMenuItem>
                {favoriteStatus && (
                    <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-red-500" onSelect={() => handleStatusChange(null)}>
                        Remove from List
                    </DropdownMenuItem>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>

      </div>

      {/* Header */}
      <header className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          {vendor.businessName}
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-accent" fill="hsl(var(--accent))" />
            <span className="font-semibold">{vendor.rating}</span>
            <span className="text-sm">({vendor.reviewsData?.length || vendor.reviews} reviews)</span>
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

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">

          {/* Photo Gallery */}
          <section>
            <h2 className="font-headline text-3xl font-bold mb-6">Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {approvedImages.slice(0, visiblePhotos).map((image, index) => (
                  <div key={index} className="relative aspect-square overflow-hidden rounded-lg shadow-md cursor-pointer" onClick={() => openLightbox(index)}>
                    <ImageWithFallback
                        src={image.url}
                        alt={`${vendor.businessName} gallery image ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-300 hover:scale-105"
                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      />
                  </div>
                )
              )}
            </div>
            {visiblePhotos < approvedImages.length && (
                <div className="mt-8 text-center">
                    <Button onClick={showMorePhotos} variant="outline">View More</Button>
                </div>
            )}
          </section>

          <Separator />
          
          {/* About Section */}
          <section>
            <h2 className="font-headline text-3xl font-bold mb-4">
              About {vendor.businessName}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {vendor.about}
            </p>
          </section>
          
           <Separator className="my-12" />

        {/* Packages & Pricing Section */}
          {vendor.plans && vendor.plans.length > 0 && (
            <section>
                <h2 className="font-headline text-3xl font-bold mb-6 text-center">
                Packages & Pricing
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {vendor.plans.map((plan) => (
                    <Card key={plan.name} className="flex flex-col">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl text-primary">
                        {plan.name}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <p className="text-3xl font-bold mb-4">₹{plan.price}</p>
                        <ul className="space-y-3">
                        {plan.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                            <span className="text-muted-foreground">
                                {feature}
                            </span>
                            </li>
                        ))}
                        </ul>
                    </CardContent>
                    </Card>
                ))}
                </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-8">
          <div className="sticky top-24 space-y-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">
                  Interested? Get in touch!
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      Check Availability
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                        modifiers={availabilityModifiers}
                        modifiersStyles={modifierStyles}
                        classNames={{
                          day: cn(
                            'h-9 w-9 p-0 font-normal aria-selected:opacity-100',
                            '[&:not([aria-selected])]:bg-green-100/50 [&:not([aria-selected])]:text-green-900', // Default to green
                            'hover:bg-accent'
                          ),
                          day_disabled: 'text-muted-foreground opacity-50 bg-background',
                        }}
                        disabled={(date) => {
                          const dateString = date.toDateString();
                          const isBooked = (availabilityModifiers.booked || []).some(a => a.toDateString() === dateString);
                          
                          const isLimitedAndNoMultiBook = (availabilityModifiers.limited || []).some(a => a.toDateString() === dateString) && !vendor.allowsMultipleBookings;

                          return isBooked || isLimitedAndNoMultiBook;
                        }}
                    />
                     <div className="p-4 border-t space-y-2 text-sm">
                        <h4 className="font-semibold">Legend</h4>
                        <div className="flex items-center gap-2">
                            <span className="w-4 h-4 rounded-full bg-green-200/50 border border-green-400"></span>
                            <span>Available</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-4 h-4 rounded-full" style={{ backgroundColor: modifierStyles.limited.backgroundColor }}></span>
                            <span>Limited Availability</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-4 h-4 rounded-full" style={{ backgroundColor: modifierStyles.booked.backgroundColor }}></span>
                            <span>Fully Booked</span>
                        </div>
                    </div>
                  </PopoverContent>
                </Popover>
                <Button asChild className="w-full" variant="secondary">
                  <a
                    href={`mailto:${vendor.emailId}`}
                    aria-label={`Contact ${vendor.businessName}`}
                  >
                    <Mail className="mr-2 h-4 w-4" /> Send an Inquiry
                  </a>
                </Button>
                {vendor.whatsapp && (
                  <Button
                    asChild
                    variant="secondary"
                    className="w-full bg-green-500 hover:bg-green-600 text-white"
                  >
                    <a
                      href={`https://wa.me/${vendor.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Contact ${vendor.businessName} on WhatsApp`}
                    >
                      <MessageCircle className="mr-2 h-4 w-4" /> Chat on WhatsApp
                    </a>
                  </Button>
                )}
                 {vendor.instagram && (
                  <Button asChild variant="secondary" className="w-full bg-gradient-to-r from-pink-500 to-yellow-500 text-white hover:opacity-90">
                    <a
                      href={`https://instagram.com/${vendor.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow ${vendor.businessName} on Instagram`}
                    >
                      <Instagram className="mr-2 h-4 w-4" /> Follow on Instagram
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className='font-headline text-2xl'>Review this vendor</CardTitle>
                <CardDescription>Share your experience with the community.</CardDescription>
              </CardHeader>
              <CardContent>
                 <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
                    <Button className='w-full' onClick={handleReviewClick} variant="outline">
                        <Edit className='mr-2 h-4 w-4'/> Write a Review
                    </Button>
                    <DialogContent className='sm:max-w-md'>
                        <DialogHeader>
                            <DialogTitle>Review {vendor.businessName}</DialogTitle>
                        </DialogHeader>
                        <ReviewForm onSubmit={handleReviewSubmit} />
                    </DialogContent>
                 </Dialog>
              </CardContent>
            </Card>
          </div>
        </aside>
      </div>

        <Separator className="my-12" />

      {/* Customer Reviews Section */}
        {vendor.reviewsData && vendor.reviewsData.length > 0 && (
        <section>
            <h2 className="font-headline text-3xl font-bold mb-6">
                What Our Customers Say
            </h2>
            <Carousel
                opts={{ align: "start", loop: true }}
                className="w-full"
            >
                <CarouselContent>
                {vendor.reviewsData.map((review, index) => {
                    const avatarImg = getImageById(review.avatarId);
                    return (
                    <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/2">
                    <div className="p-2 h-full">
                        <Card className="h-full flex flex-col justify-between group">
                        <CardContent className="p-6 relative">
                            {isAdmin && (
                                <Button 
                                variant="ghost" 
                                size="icon" 
                                className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100"
                                onClick={() => setReviewToDelete(review)}
                                >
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
                                    <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                        i < review.rating
                                        ? 'text-accent fill-accent'
                                        : 'text-muted-foreground/50'
                                    }`}
                                    />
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
        )}

      <Separator className="my-12" />

      {/* Similar Vendors Section */}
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
            <Carousel
                opts={{
                align: 'start',
                loop: true,
                }}
                className="w-full mt-12"
            >
                <CarouselContent className="-ml-4">
                {similarVendors.map((vendor) => (
                    <CarouselItem
                    key={vendor.id}
                    className="pl-4 md:basis-1/2 lg:basis-1/3"
                    >
                    <div className="p-1">
                        <VendorCard vendor={vendor} />
                    </div>
                    </CarouselItem>
                ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:flex" />
                <CarouselNext className="hidden sm:flex" />
            </Carousel>
        </section>
      )}

    </div>
    
    {/* Lightbox Dialog */}
    <Dialog open={isLightboxOpen} onOpenChange={setIsLightboxOpen}>
        <DialogContent className="max-w-5xl h-[90vh] p-0 border-0 bg-transparent flex flex-col items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
                <ImageWithFallback
                    src={approvedImages[selectedImageIndex]?.url || ''}
                    alt={`${vendor.businessName} gallery image ${selectedImageIndex + 1}`}
                    fill
                    className="object-contain"
                />
            </div>
             <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white"
                onClick={(e) => { e.stopPropagation(); goToPreviousImage(); }}
                >
                <ChevronLeft className="h-8 w-8" />
            </Button>
            <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white"
                onClick={(e) => { e.stopPropagation(); goToNextImage(); }}
                >
                <ChevronRight className="h-8 w-8" />
            </Button>
             <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 h-12 w-12 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white"
                onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
                >
                <X className="h-8 w-8" />
            </Button>
        </DialogContent>
    </Dialog>


    <AlertDialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Login Required</AlertDialogTitle>
            <AlertDialogDescription>
              Please log in to add this vendor to your favorites list.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => router.push('/login')}>
              Login
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
       <AlertDialog open={showReviewInfoDialog} onOpenChange={setShowReviewInfoDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Review Requirement</AlertDialogTitle>
            <AlertDialogDescription>
              {user 
                ? "To leave a review, you must have a confirmed 'Booked' status with this vendor."
                : "To leave a review, you must first log in and have a confirmed 'Booked' status with this vendor."
              }
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => {
                if (!user) {
                  router.push('/login');
                }
                setShowReviewInfoDialog(false);
            }}>
              {user ? "Got it" : "Login"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={!!reviewToDelete} onOpenChange={(open) => !open && setReviewToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action will permanently delete the review by {reviewToDelete?.name}. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteReview} className="bg-destructive hover:bg-destructive/90">
              Delete Review
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
