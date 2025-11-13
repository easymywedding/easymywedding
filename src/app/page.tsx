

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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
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
  Globe,
  LayoutList,
  BookOpen,
  PiggyBank,
  Check,
} from 'lucide-react';
import { featuredVendors, weddingThemes, popularSearches, vendorCategories, keralaCities, planningTools, vendors } from '@/lib/data';
import { getImageById } from '@/lib/placeholder-images';
import Autoplay from 'embla-carousel-autoplay';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { VendorCard } from '@/components/vendor-card';

export default function Home() {
  const heroImage = getImageById('hero-hindu-wedding');
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  
  const websiteToolImage = getImageById('planning-tool-website');
  const checklistToolImage = getImageById('planning-tool-checklist');
  const realWeddingsToolImage = getImageById('planning-tool-real-weddings');

  const vendorsOnPromotion = vendors.filter(vendor => vendor.promotion);


  const handleSearch = () => {
    if (selectedCategory || selectedCity) {
      const query = new URLSearchParams({
        category: selectedCategory,
        city: selectedCity,
      }).toString();
      router.push(`/search?${query}`);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] w-full text-white">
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
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold !leading-tight tracking-tighter">
            Crafting Unforgettable{' '}
            <span className="text-primary">Kerala</span> Weddings
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-neutral-200">
            Discover the best vendors and themes to make your special day a
            masterpiece of tradition and elegance.
          </p>
          <div className="mt-8 w-full max-w-3xl mx-auto bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-2">
            <div className="flex flex-col md:flex-row items-center gap-2">
              <div className="w-full md:flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Select onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full h-12 bg-white border-border rounded-md text-foreground focus:ring-primary focus:ring-2 text-left px-4">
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
                  <SelectTrigger className="w-full h-12 bg-white border-border rounded-md text-foreground focus:ring-primary focus:ring-2 text-left px-4">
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
              <Button size="lg" className="h-12 w-full md:w-auto px-8" onClick={handleSearch}>
                Get Start Planning
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Popular Searches Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
              Popular Searches
            </h2>
          </div>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 3000,
              }),
            ]}
            className="w-full mt-12"
          >
            <CarouselContent>
              {popularSearches.map((search) => {
                const searchImage = getImageById(search.imageId);
                return (
                  <CarouselItem
                    key={search.name}
                    className="md:basis-1/3 lg:basis-1/5"
                  >
                    <div className="p-1">
                      <Link href={search.href} className="block group">
                        <Card className="overflow-hidden">
                          {searchImage && (
                            <ImageWithFallback
                              src={searchImage.imageUrl}
                              alt={searchImage.description}
                              width={400}
                              height={500}
                              className="object-cover w-full h-80 transition-transform duration-300 group-hover:scale-105"
                              data-ai-hint={searchImage.imageHint}
                            />
                          )}
                          <CardContent className="p-4">
                            <p className="text-center font-semibold">
                              {search.name}
                            </p>
                          </CardContent>
                        </Card>
                      </Link>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </Carousel>
        </div>
      </section>
      
       {/* Planning Tools Section */}
        <section className="bg-card py-16 md:py-24">
            <div className="container">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">
                        Your Wedding, Your Way
                    </h2>
                    <p className="mt-4 text-muted-foreground text-lg">
                        All the tools you need for a stress-free wedding planning experience.
                    </p>
                </div>
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                     <Card className="flex flex-col group overflow-hidden">
                        {websiteToolImage && (
                            <div className="relative h-56 overflow-hidden">
                                <ImageWithFallback src={websiteToolImage.imageUrl} alt={websiteToolImage.description} fill className="object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint={websiteToolImage.imageHint} />
                            </div>
                        )}
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">Build Your Wedding Website</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <CardDescription>
                                Share your story, event details, and photos with a beautiful, free website for your guests.
                            </CardDescription>
                        </CardContent>
                        <CardFooter>
                            <Button variant="link" asChild className="p-0 h-auto">
                                <Link href="/website">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
                            </Button>
                        </CardFooter>
                    </Card>
                     <Card className="flex flex-col group overflow-hidden">
                        {checklistToolImage && (
                            <div className="relative h-56 overflow-hidden">
                                <ImageWithFallback src={checklistToolImage.imageUrl} alt={checklistToolImage.description} fill className="object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint={checklistToolImage.imageHint} />
                            </div>
                        )}
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">Planning Tools & Checklist</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <CardDescription>
                                Stay organized with our comprehensive checklist, budget planner, and guest list manager.
                            </CardDescription>
                        </CardContent>
                        <CardFooter>
                            <Button variant="link" asChild className="p-0 h-auto">
                                <Link href="/checklist">Start Planning <ArrowRight className="ml-2 h-4 w-4" /></Link>
                            </Button>
                        </CardFooter>
                    </Card>
                     <Card className="flex flex-col group overflow-hidden">
                         {realWeddingsToolImage && (
                            <div className="relative h-56 overflow-hidden">
                                <ImageWithFallback src={realWeddingsToolImage.imageUrl} alt={realWeddingsToolImage.description} fill className="object-cover group-hover:scale-105 transition-transform duration-300" data-ai-hint={realWeddingsToolImage.imageHint} />
                            </div>
                        )}
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">Wedding Tips</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                           <CardDescription>
                                Get expert advice and inspiration for planning the perfect Kerala wedding, from traditions to trends.
                            </CardDescription>
                        </CardContent>
                         <CardFooter>
                            <Button variant="link" asChild className="p-0 h-auto">
                                <Link href="/wedding-tips">Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>

      {/* Featured Vendors Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
              Featured Vendors
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Handpicked professionals to bring your wedding vision to life.
            </p>
          </div>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 3500,
              }),
            ]}
            className="w-full mt-12"
          >
            <CarouselContent className="-ml-4">
              {featuredVendors.map((vendor) => (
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
          <div className="mt-12 text-center">
            <Button size="lg" variant="outline" asChild>
              <Link href="/vendors">
                View All Vendors <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

       {/* Vendors on Promotion Section */}
      {vendorsOnPromotion.length > 0 && (
        <section className="py-16 md:py-24 bg-card">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">
                Vendors on Promotion
              </h2>
              <p className="mt-4 text-muted-foreground text-lg">
                Check out these exclusive deals for your wedding.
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
              className="w-full mt-12"
            >
              <CarouselContent className="-ml-4">
                {vendorsOnPromotion.map((vendor) => (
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
          </div>
        </section>
      )}

      {/* Why Choose Us Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
              Why Choose Ease My Wedding?
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              The simplest way to plan your perfect Kerala wedding.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-8 flex flex-col items-center">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                <PiggyBank className="w-10 h-10 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Save More</CardTitle>
              <CardDescription className="mt-2">
                Find the best vendors that fit your budget. Compare prices and services to get the most value without compromising on quality.
              </CardDescription>
            </Card>
            <Card className="text-center p-8 flex flex-col items-center">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                <ClipboardList className="w-10 h-10 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Do More</CardTitle>
              <CardDescription className="mt-2">
                Manage all your bookings in one place. Our platform streamlines communication and planning, giving you more time to enjoy the process.
              </CardDescription>
            </Card>
            <Card className="text-center p-8 flex flex-col items-center">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                <Gift className="w-10 h-10 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Experience More</CardTitle>
              <CardDescription className="mt-2">
                From traditional themes to modern trends, discover unique ideas to make your wedding an unforgettable experience for everyone.
              </CardDescription>
            </Card>
          </div>
        </div>
      </section>

      {/* Vendor Categories Section */}
      <section className="py-16 md:py-24 pattern-bg">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
              Build your vendor team
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 text-center">
            {vendorCategories.filter(cat => !cat.hidden).map((category) => (
              <Link
                key={category.slug}
                href={`/vendors/${category.slug}`}
                className="group relative block bg-background/80 backdrop-blur-sm p-6 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden category-button"
              >
                <span className="relative z-10 font-semibold text-lg text-foreground transition-colors duration-300">
                  {category.name}
                </span>
              </Link>
            ))}
             <Link
                href={`/vendors`}
                className="group relative block bg-background/80 backdrop-blur-sm p-6 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden category-button"
              >
                <span className="relative z-10 font-semibold text-lg text-foreground transition-colors duration-300">
                  View All
                </span>
              </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

