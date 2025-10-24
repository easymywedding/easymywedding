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
  CarouselNext,
  CarouselPrevious,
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
  Utensils,
  Camera,
  Building,
  Palette,
  MicVocal,
  Users,
  Gem,
  Shirt,
  Sparkles,
  Cake,
  Mail,
  Car,
  Music,
  MapPin,
  Briefcase,
  Search,
} from 'lucide-react';
import { featuredVendors, weddingThemes } from '@/lib/data';
import { getImageById } from '@/lib/placeholder-images';
import Autoplay from 'embla-carousel-autoplay';
import React from 'react';

const vendorCategories = [
  { name: 'Wedding Venues / Auditoriums', icon: Building },
  { name: 'Wedding Planner / Manager or choreography', icon: Users },
  { name: 'Decoration & stage design', icon: Palette },
  { name: 'Food & Caterings', icon: Utensils },
  { name: 'Photo & Videography', icon: Camera },
  { name: 'Beauty & Grooming', icon: MicVocal },
  { name: 'Gold & Diamonds', icon: Gem },
  { name: 'Fashion & Jwellers', icon: Shirt },
  { name: 'Rental Jwellers', icon: Sparkles },
  { name: 'Rental wedding dress', icon: Shirt },
  { name: 'Wedding Cakes', icon: Cake },
  { name: 'Wedding cards', icon: Mail },
  { name: 'Rental Cars', icon: Car },
  { name: 'Entertainment', icon: Music },
];

const keralaCities = [
  'Thiruvananthapuram',
  'Kochi',
  'Kozhikode',
  'Thrissur',
  'Malappuram',
  'Kannur',
  'Kollam',
  'Palakkad',
  'Alappuzha',
  'Kottayam',
];

const popularSearches = [
  { name: 'Bridal Wear', imageId: 'popular-bridal-wear' },
  { name: 'Bridal Makeup', imageId: 'popular-bridal-makeup' },
  { name: 'Photographers', imageId: 'popular-photographers' },
  { name: 'Invitations', imageId: 'popular-invitations' },
  { name: 'Catering Services', imageId: 'popular-catering' },
];

export default function Home() {
  const heroImage = getImageById('hero-hindu-wedding');

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] w-full text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            sizes="100vw"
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
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/vendors">
                Explore Vendors <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/register">Become a Vendor</Link>
            </Button>
          </div>
          <div className="mt-8 w-full max-w-3xl mx-auto bg-white rounded-md shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-[1fr,1fr,auto] items-center">
              <Select>
                <SelectTrigger className="w-full h-14 bg-white border-0 rounded-l-md text-foreground focus:ring-0 text-left px-4">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-muted-foreground" />
                    <SelectValue placeholder="Select vendor type" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {vendorCategories.map((category) => (
                    <SelectItem key={category.name} value={category.name}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="w-px h-8 bg-border mx-0" />
              <Select>
                <SelectTrigger className="w-full h-14 bg-white border-0 rounded-none text-foreground focus:ring-0 text-left px-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <SelectValue placeholder="Select city" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {keralaCities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button size="lg" className="rounded-r-md rounded-l-none h-14 w-full md:w-auto px-8 bg-pink-600 hover:bg-pink-700 text-white">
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
                      <Card className="overflow-hidden group">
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
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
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
                <Card
                  key={vendor.id}
                  className="overflow-hidden hover:shadow-2xl transition-shadow duration-300 group"
                >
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

      {/* Vendor Categories Section */}
      <section
        className="py-16 md:py-24"
        style={
          {
            '--primary-hsl': '325 82% 56%',
            '--primary-foreground-hsl': '325 82% 96%',
          } as React.CSSProperties
        }
      >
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
            {vendorCategories.map((category) => (
              <Card
                key={category.name}
                className="group hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center p-6 bg-card"
              >
                <div
                  className="p-4 rounded-full transition-colors group-hover:bg-primary/20"
                  style={{ backgroundColor: 'hsla(var(--primary-hsl), 0.1)' }}
                >
                  <category.icon
                    className="w-10 h-10"
                    style={{ color: 'hsl(var(--primary-hsl))' }}
                  />
                </div>
                <CardHeader className="p-4">
                  <CardTitle className="text-lg font-semibold leading-tight text-card-foreground">
                    {category.name}
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
