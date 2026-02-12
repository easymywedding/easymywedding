
'use client';
import ImageWithFallback from '@/components/image-with-fallback';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ArrowRight,
  ClipboardList,
  Gift,
  LayoutList,
  BookOpen,
  PiggyBank,
  ChevronRight,
} from 'lucide-react';
import { popularSearches, vendorCategories, keralaCities } from '@/lib/data';
import { getImageById } from '@/lib/placeholder-images';
import Autoplay from 'embla-carousel-autoplay';
import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { VendorCard } from '@/components/vendor-card';
import { useUser, useFirestore, useDoc, useMemoFirebase, useCollection } from '@/firebase';
import { collection, query, where, doc } from 'firebase/firestore';
import type { UserProfile, Vendor } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { AdDisplay } from '@/components/ads/ad-display';

const OfferZoneBar = () => {
  const offerText = "Offer Zone";
  const repeatedText = Array(20).fill(offerText).join(" • ");

  return (
    <div className="relative w-full overflow-hidden bg-background text-white h-10 flex items-center border-y">
      <div className="absolute inset-0 whitespace-nowrap animate-scroll">
        <span className="text-sm md:text-lg font-bold uppercase tracking-wider text-red-600">
          {repeatedText}
        </span>
      </div>
    </div>
  );
};


export default function Home() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [firestore, user]
  );
  const { data: userData, isLoading: isUserDataLoading } = useDoc<UserProfile>(userDocRef);

  const vendorsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'vendors'), where('status', '==', 'Approved'));
  }, [firestore]);

  const { data: vendors, isLoading: areVendorsLoading } = useCollection<Vendor>(vendorsQuery);
  
  useEffect(() => {
    if (!isUserLoading && user && !isUserDataLoading && userData) {
      if (userData.role === 'Admin') {
        router.replace('/admin/dashboard');
      } else if (userData.role === 'Vendor') {
        router.replace('/vendors/dashboard');
      }
    }
  }, [user, userData, isUserLoading, isUserDataLoading, router]);


  const heroImage = getImageById('hero-hindu-wedding');
  const websiteToolImage = getImageById('planning-tool-website');
  const checklistToolImage = getImageById('planning-tool-checklist');
  const realWeddingsToolImage = getImageById('planning-tool-real-weddings');
  
  // Custom images for the new section
  const guestListImg = getImageById('gallery-photographer-7');
  const budgetImg = getImageById('gallery-planner-3');
  const checkListImg = getImageById('planning-tool-checklist');

  const vendorsOnPromotion = useMemo(() => vendors?.filter(vendor => vendor.promotion).slice(0, 3) || [], [vendors]);
  const featuredVendors = useMemo(() => vendors?.filter(vendor => vendor.featured) || [], [vendors]);

  const handleSearch = () => {
    if (selectedCategory || selectedCity) {
      const query = new URLSearchParams({
        category: selectedCategory,
        city: selectedCity,
      }).toString();
      router.push(`/search?${query}`);
    }
  };
  
  const isLoading = isUserLoading || isUserDataLoading || areVendorsLoading;

  if (isLoading && (!vendors || !userDocRef)) {
    return (
       <div className="container py-8">
        <div className="space-y-6">
          <Skeleton className="h-[50vh] w-full" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }
  
  if (userData?.role === 'Vendor' || userData?.role === 'Admin') {
     return (
      <div className="container py-12">
        <div className="space-y-8">
          <Skeleton className="h-[50vh] w-full" />
        </div>
      </div>
    );
  }

  return (
    <div>
      <AdDisplay type="popup" />
      <AdDisplay type="homepage_sub" />

      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[70vh] w-full text-white">
        {heroImage && (
           <ImageWithFallback
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 z-10 max-w-4xl p-4 text-center flex flex-col items-center justify-center h-full mx-auto">
          <h1 className="font-headline text-3xl md:text-6xl lg:text-7xl font-bold !leading-tight tracking-tighter">
            Crafting Unforgettable{' '}
            <span className="text-primary">Kerala</span> Weddings
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-base md:text-xl text-neutral-200">
            Discover the best vendors and themes to make your special day a
            masterpiece of tradition and elegance.
          </p>
          <div className="mt-6 w-full max-w-3xl mx-auto bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-1 md:p-2">
            <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-2">
              <div className="w-full md:flex-1 grid grid-cols-1 sm:grid-cols-2 gap-1.5 md:gap-2">
                <Select onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full h-10 md:h-12 bg-white border-border rounded-md text-foreground focus:ring-primary focus:ring-2 text-left px-3 md:px-4 text-sm md:text-base">
                    <SelectValue placeholder="Select vendor type" />
                  </SelectTrigger>
                  <SelectContent>
                    {vendorCategories.filter(vc => !vc.hidden).map((category) => (
                      <SelectItem key={category.slug} value={category.slug}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select onValueChange={setSelectedCity}>
                  <SelectTrigger className="w-full h-10 md:h-12 bg-white border-border rounded-md text-foreground focus:ring-primary focus:ring-2 text-left px-3 md:px-4 text-sm md:text-base">
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    {keralaCities.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button size="lg" className="h-10 md:h-12 w-full md:w-auto px-6 md:px-8 text-sm md:text-base" onClick={handleSearch}>
                Get Start Planning
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Searches Section */}
      <section className="bg-secondary py-10 md:py-16">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-headline text-2xl md:text-4xl font-bold">
              Popular Searches
            </h2>
            <p className="mt-2 text-muted-foreground text-base md:text-lg">
              Find inspiration and the most sought-after vendors.
            </p>
          </div>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 4000,
              }),
            ]}
            className="w-full mt-8 md:mt-12"
          >
            <CarouselContent className="-ml-4">
              {popularSearches.map((search) => {
                const searchImage = getImageById(search.imageId);
                return (
                  <CarouselItem
                    key={search.name}
                    className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
                  >
                    <Link href={search.href} className="group block">
                      <div className="relative aspect-square overflow-hidden rounded-lg shadow-sm">
                        {searchImage && (
                          <ImageWithFallback
                            src={searchImage.imageUrl}
                            alt={searchImage.description}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                            data-ai-hint={searchImage.imageHint}
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-0 p-3 md:p-4 text-white">
                          <h3 className="font-semibold text-sm md:text-lg leading-tight">
                            {search.name}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </section>
      
       {/* Featured Vendors Section */}
      <section className="bg-white py-10 md:py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8 items-center">
            <div className="lg:col-span-1 text-center lg:text-left">
              <h2 className="font-headline text-2xl md:text-4xl font-bold">
                Featured Vendors
              </h2>
              <p className="mt-2 text-muted-foreground text-base md:text-lg">
                Handpicked professionals for your wedding.
              </p>
              <Button size="lg" variant="outline" asChild className="mt-6 md:mt-8">
                <Link href="/vendors">
                  View All Vendors <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="lg:col-span-3">
              <Carousel
                opts={{
                  align: 'start',
                  loop: true,
                }}
                plugins={[
                  Autoplay({
                    delay: 3000,
                    stopOnInteraction: false,
                  }),
                ]}
                className="w-full"
              >
                <CarouselContent className="-ml-4">
                  {featuredVendors.map((vendor) => (
                    <CarouselItem key={vendor.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                      <div className="p-1 h-full">
                        <VendorCard vendor={vendor} />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:flex -left-4" />
                <CarouselNext className="hidden sm:flex -right-4" />
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      {/* Your Dream Wedding, Handled Section (New Visual Style) */}
      <section className="bg-[#dce4d7] py-12 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-4 space-y-4 text-center lg:text-left">
              <h2 className="font-headline text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                Your Dream Wedding, Handled.
              </h2>
              <p className="text-lg md:text-xl text-gray-700 font-medium">
                Every step, from the 'yes', to I do away.
              </p>
            </div>

            {/* Right Cards */}
            <div className="lg:col-span-8 space-y-6">
              {/* Card 1: Guest List */}
              <Card className="rounded-[2rem] border-none shadow-xl overflow-hidden group">
                <div className="flex flex-col md:flex-row h-full md:h-48">
                  <div className="relative w-full md:w-1/3 h-48 md:h-full overflow-hidden">
                    {guestListImg && (
                      <ImageWithFallback 
                        src={guestListImg.imageUrl} 
                        alt="Guests laughing" 
                        fill 
                        className="object-cover transition-transform duration-500 group-hover:scale-105" 
                        data-ai-hint={guestListImg.imageHint}
                      />
                    )}
                  </div>
                  <div className="flex-1 p-6 md:p-8 flex flex-col justify-center gap-2">
                    <Link href="/guests" className="flex items-center gap-2 group/title">
                      <h3 className="text-2xl font-headline font-bold text-gray-900 group-hover/title:text-primary transition-colors">Invites & Guest List</h3>
                      <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/title:translate-x-1" />
                    </Link>
                    <p className="text-muted-foreground text-sm md:text-base">Design RSVPS, get to track guests, all one place.</p>
                    <Button asChild className="mt-4 w-fit rounded-full bg-[#a16464] hover:bg-[#8a5252] text-white font-semibold">
                      <Link href="/guests">Manage Guests</Link>
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Card 2: Budgets */}
              <Card className="rounded-[2rem] border-none shadow-xl overflow-hidden group">
                <div className="flex flex-col md:flex-row h-full md:h-48">
                  <div className="flex-1 p-6 md:p-8 flex flex-col justify-center gap-2 order-2 md:order-1">
                    <Link href="/budget" className="flex items-center gap-2 group/title">
                      <h3 className="text-2xl font-headline font-bold text-gray-900 group-hover/title:text-primary transition-colors">Budgets</h3>
                      <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/title:translate-x-1" />
                    </Link>
                    <p className="text-muted-foreground text-sm md:text-base">Track your spending and stay on top of your wedding finances with ease.</p>
                    <Button asChild className="mt-4 w-fit rounded-full bg-[#a16464] hover:bg-[#8a5252] text-white font-semibold">
                      <Link href="/budget">Manage Budget</Link>
                    </Button>
                  </div>
                  <div className="relative w-full md:w-1/3 h-48 md:h-full overflow-hidden order-1 md:order-2">
                    {budgetImg && (
                      <ImageWithFallback 
                        src={budgetImg.imageUrl} 
                        alt="Budget planning" 
                        fill 
                        className="object-cover transition-transform duration-500 group-hover:scale-105" 
                        data-ai-hint={budgetImg.imageHint}
                      />
                    )}
                  </div>
                </div>
              </Card>

              {/* Card 3: Checklist */}
              <Card className="rounded-[2rem] border-none shadow-xl overflow-hidden group">
                <div className="flex flex-col md:flex-row h-full md:h-48">
                  <div className="relative w-full md:w-1/3 h-48 md:h-full overflow-hidden">
                    {checkListImg && (
                      <ImageWithFallback 
                        src={checkListImg.imageUrl} 
                        alt="Wedding checklist" 
                        fill 
                        className="object-cover transition-transform duration-500 group-hover:scale-105" 
                        data-ai-hint={checkListImg.imageHint}
                      />
                    )}
                  </div>
                  <div className="flex-1 p-6 md:p-8 flex flex-col justify-center gap-2">
                    <Link href="/checklist" className="flex items-center gap-2 group/title">
                      <h3 className="text-2xl font-headline font-bold text-gray-900 group-hover/title:text-primary transition-colors">Planning Tools</h3>
                      <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/title:translate-x-1" />
                    </Link>
                    <p className="text-muted-foreground text-sm md:text-base">Budgeting, vendors website — simplified. Keep track of every detail.</p>
                    <Button asChild className="mt-4 w-fit rounded-full bg-[#a16464] hover:bg-[#8a5252] text-white font-semibold">
                      <Link href="/checklist">Start Planning</Link>
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

       {/* Offer Zone Section */}
      {vendorsOnPromotion.length > 0 && (
        <section className="bg-card dark:bg-gray-900">
          <OfferZoneBar />
          <div className="container py-10 md:py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {vendorsOnPromotion.map((vendor) => (
                <VendorCard key={vendor.id} vendor={vendor} />
              ))}
            </div>
          </div>
        </section>
      )}
      
       {/* Planning Tools Section (Original) */}
        <section className="bg-card py-10 md:py-16">
            <div className="container">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headline text-2xl md:text-4xl font-bold">
                        Your Wedding, Your Way
                    </h2>
                    <p className="mt-2 text-muted-foreground text-base md:text-lg">
                        Simple tools for stress-free planning.
                    </p>
                </div>
                <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                     <Card className="flex flex-col group overflow-hidden shadow-sm">
                        {websiteToolImage && (
                            <div className="relative h-48 md:h-56 overflow-hidden">
                                <ImageWithFallback src={websiteToolImage.imageUrl} alt={websiteToolImage.description} fill className="object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint={websiteToolImage.imageHint} />
                            </div>
                        )}
                        <CardHeader className="p-4 md:p-6 pb-2">
                            <CardTitle className="font-headline text-xl md:text-2xl">Wedding Website</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow p-4 md:p-6 pt-0">
                            <CardDescription className="text-sm md:text-base">
                                Share your story and event details with a beautiful website for your guests.
                            </CardDescription>
                        </CardContent>
                        <CardFooter className="p-4 md:p-6 pt-0">
                            <Button variant="link" asChild className="p-0 h-auto font-semibold">
                                <Link href="/website">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
                            </Button>
                        </CardFooter>
                    </Card>
                     <Card className="flex flex-col group overflow-hidden shadow-sm">
                        {checklistToolImage && (
                            <div className="relative h-48 md:h-56 overflow-hidden">
                                <ImageWithFallback src={checklistToolImage.imageUrl} alt={checklistToolImage.description} fill className="object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint={checklistToolImage.imageHint} />
                            </div>
                        )}
                        <CardHeader className="p-4 md:p-6 pb-2">
                            <CardTitle className="font-headline text-xl md:text-2xl">Planning Tools</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow p-4 md:p-6 pt-0">
                            <CardDescription className="text-sm md:text-base">
                                Stay organized with our checklist, budget planner, and guest list manager.
                            </CardDescription>
                        </CardContent>
                        <CardFooter className="p-4 md:p-6 pt-0">
                            <Button variant="link" asChild className="p-0 h-auto font-semibold">
                                <Link href="/checklist">Start Planning <ArrowRight className="ml-2 h-4 w-4" /></Link>
                            </Button>
                        </CardFooter>
                    </Card>
                     <Card className="flex flex-col group overflow-hidden shadow-sm">
                         {realWeddingsToolImage && (
                            <div className="relative h-48 md:h-56 overflow-hidden">
                                <ImageWithFallback src={realWeddingsToolImage.imageUrl} alt={realWeddingsToolImage.description} fill className="object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint={realWeddingsToolImage.imageHint} />
                            </div>
                        )}
                        <CardHeader className="p-4 md:p-6 pb-2">
                            <CardTitle className="font-headline text-xl md:text-2xl">Wedding Blogs</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow p-4 md:p-6 pt-0">
                           <CardDescription className="text-sm md:text-base">
                                Get expert advice and inspiration for planning the perfect Kerala wedding.
                            </CardDescription>
                        </CardContent>
                         <CardFooter className="p-4 md:p-6 pt-0">
                            <Button variant="link" asChild className="p-0 h-auto font-semibold">
                                <Link href="/blog">Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>

      {/* Why Choose Us Section */}
      <section className="bg-white py-10 md:py-16">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-headline text-2xl md:text-4xl font-bold">
              Why Ease My Wedding?
            </h2>
            <p className="mt-2 text-muted-foreground text-base md:text-lg">
              The simplest way to plan your perfect day.
            </p>
          </div>
          <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <Card className="text-center p-6 md:p-8 flex flex-col items-center shadow-sm">
              <div className="p-3 bg-primary/10 rounded-full mb-4">
                <PiggyBank className="w-8 h-8 md:w-10 md:h-10 text-primary" />
              </div>
              <CardTitle className="font-headline text-xl md:text-2xl">Save More</CardTitle>
              <CardDescription className="mt-2 text-sm md:text-base">
                Find the best vendors that fit your budget. Compare prices and services to get the most value.
              </CardDescription>
            </Card>
            <Card className="text-center p-6 md:p-8 flex flex-col items-center shadow-sm">
              <div className="p-3 bg-primary/10 rounded-full mb-4">
                <ClipboardList className="w-8 h-8 md:w-10 md:h-10 text-primary" />
              </div>
              <CardTitle className="font-headline text-xl md:text-2xl">Do More</CardTitle>
              <CardDescription className="mt-2 text-sm md:text-base">
                Manage all your bookings in one place. Our platform streamlines communication and planning.
              </CardDescription>
            </Card>
            <Card className="text-center p-6 md:p-8 flex flex-col items-center shadow-sm">
              <div className="p-3 bg-primary/10 rounded-full mb-4">
                <Gift className="w-8 h-8 md:w-10 md:h-10 text-primary" />
              </div>
              <CardTitle className="font-headline text-xl md:text-2xl">Experience More</CardTitle>
              <CardDescription className="mt-2 text-sm md:text-base">
                From traditional themes to modern trends, discover unique ideas for an unforgettable experience.
              </CardDescription>
            </Card>
          </div>
        </div>
      </section>

      {/* Vendor Categories Section */}
      <section className="py-10 md:py-16 pattern-bg">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-headline text-2xl md:text-4xl font-bold">
              Build your vendor team
            </h2>
          </div>
          <div className="mt-8 md:mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6 text-center">
            {vendorCategories.filter(cat => !cat.hidden).map((category) => (
              <Link
                key={category.slug}
                href={`/vendors/${category.slug}`}
                className="group relative block bg-background/80 backdrop-blur-sm p-4 md:p-6 rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden category-button"
              >
                <span className="relative z-10 font-semibold text-sm md:text-lg text-foreground transition-colors duration-300">
                  {category.name}
                </span>
              </Link>
            ))}
             <Link
                href={`/vendors`}
                className="group relative block bg-background/80 backdrop-blur-sm p-4 md:p-6 rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden category-button"
              >
                <span className="relative z-10 font-semibold text-sm md:text-lg text-foreground transition-colors duration-300">
                  View All
                </span>
              </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
