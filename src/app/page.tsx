'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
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
  PiggyBank
} from 'lucide-react';
import { featuredVendors, weddingThemes, popularSearches, vendorCategories, keralaCities } from '@/lib/data';
import { getImageById } from '@/lib/placeholder-images';
import Autoplay from 'embla-carousel-autoplay';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const heroImage = getImageById('hero-hindu-wedding');
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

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
           <Image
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
                Get Started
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
                            <Image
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

      {/* Wedding Themes Section */}
      <section className="bg-card py-16 md:py-24">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
              Curated Wedding Themes
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Inspiration for every couple, from timeless traditions to modern
              chic.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {weddingThemes.map((theme) => {
              const themeImage = getImageById(theme.imageId);
              return (
                <Card
                  key={theme.id}
                  className="overflow-hidden group hover:shadow-2xl transition-shadow duration-300"
                >
                  <CardHeader className="p-0">
                    {themeImage && (
                      <Image
                        src={themeImage.imageUrl}
                        alt={themeImage.description}
                        width={600}
                        height={400}
                        className="object-cover w-full h-60 group-hover:scale-105 transition-transform duration-300"
                        data-ai-hint={themeImage.imageHint}
                      />
                    )}
                  </CardHeader>
                  <CardContent className="p-6">
                    <CardTitle className="font-headline text-2xl text-primary">
                      {theme.name}
                    </CardTitle>
                    <CardDescription className="mt-2">
                      {theme.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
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
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredVendors.map((vendor) => {
              const vendorImage = getImageById(vendor.imageId);
              return (
                <Link
                  key={vendor.id}
                  href={`/vendors/${vendor.categorySlug}/${vendor.id}`}
                  className="group"
                >
                  <Card className="overflow-hidden hover:shadow-2xl transition-shadow duration-300 group">
                    <div className="overflow-hidden">
                      {vendorImage && (
                        <Image
                          src={vendorImage.imageUrl}
                          alt={vendorImage.description}
                          width={400}
                          height={300}
                          className="object-cover w-full h-52 transition-transform duration-300 group-hover:scale-105"
                          data-ai-hint={vendorImage.imageHint}
                        />
                      )}
                    </div>
                    <CardContent className="p-4">
                      <CardTitle className="font-headline text-xl">
                        {vendor.name}
                      </CardTitle>
                      <p className="text-sm font-semibold text-primary mt-1">
                        {vendor.service}
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        {vendor.priceRange}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
          <div className="mt-12 text-center">
            <Button size="lg" variant="outline" asChild>
              <Link href="/vendors">
                View All Vendors <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-card py-16 md:py-24">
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
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
              Vendor Categories
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Find exactly who you're looking for.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {vendorCategories.filter(vc => !vc.hidden).map((category) => (
              <Link key={category.name} href={`/vendors/${category.slug}`} className="group">
                <Card
                  className="group hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center p-6 bg-card h-full"
                >
                  <div
                    className="p-4 rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20"
                  >
                    <category.icon
                      className="w-10 h-10 text-primary"
                    />
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="text-lg font-semibold leading-tight text-card-foreground">
                      {category.name}
                    </CardTitle>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

    
