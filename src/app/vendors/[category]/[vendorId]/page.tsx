
'use client';
import { vendors, Vendor } from '@/lib/data';
import { getImageById } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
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
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import { Calendar } from '@/components/ui/calendar';
import { useState } from 'react';

export default function VendorDetailPage({
  params,
}: {
  params: { category: string; vendorId: string };
}) {
  const { vendorId } = params;
  const vendor = vendors.find((v) => v.id === vendorId) as Vendor | undefined;

  const [date, setDate] = useState<Date | undefined>();

  if (!vendor) {
    notFound();
  }

  const bookedStyle = {
    backgroundColor: 'hsl(var(--destructive))',
    color: 'hsl(var(--destructive-foreground))',
    opacity: '0.8',
  };

  return (
    <div className="container py-12 md:py-16">
      <div className="mb-8">
        <Link
          href={`/vendors/${vendor.categorySlug}`}
          className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to {vendor.service}
        </Link>
      </div>

      {/* Header */}
      <header className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          {vendor.name}
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-accent" fill="hsl(var(--accent))" />
            <span className="font-semibold">{vendor.rating}</span>
            <span className="text-sm">({vendor.reviews} reviews)</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{vendor.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <CheckCircle className="w-4 h-4" />
            <span>{vendor.experience} Experience</span>
          </div>
        </div>
      </header>

      {/* Gallery */}
      <section className="mb-12">
        <Carousel className="w-full">
          <CarouselContent>
            {vendor.galleryImageIds.map((id, index) => {
              const img = getImageById(id);
              return (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    {img && (
                      <Image
                        src={img.imageUrl}
                        alt={`${vendor.name} gallery image ${index + 1}`}
                        width={600}
                        height={400}
                        className="rounded-lg object-cover aspect-video"
                        data-ai-hint={img.imageHint}
                      />
                    )}
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          {/* About Section */}
          <section className="mb-12">
            <h2 className="font-headline text-3xl font-bold mb-4">
              About {vendor.name}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {vendor.about}
            </p>
          </section>

          {/* Plans Section */}
          <section>
            <h2 className="font-headline text-3xl font-bold mb-6">
              Packages & Pricing
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
        </div>

        {/* Contact & Booking Card */}
        <aside className="lg:col-span-1">
          <Card className="sticky top-24 shadow-lg">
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
                    modifiers={{ booked: vendor.bookedDays }}
                    modifiersStyles={{ booked: bookedStyle }}
                    disabled={(date) =>
                      vendor.bookedDays.some(
                        (bookedDate) =>
                          date.getFullYear() === bookedDate.getFullYear() &&
                          date.getMonth() === bookedDate.getMonth() &&
                          date.getDate() === bookedDate.getDate()
                      )
                    }
                  />
                </PopoverContent>
              </Popover>
              <Button asChild className="w-full">
                <a
                  href={`mailto:${vendor.contact}`}
                  aria-label={`Contact ${vendor.name}`}
                >
                  <Mail className="mr-2 h-4 w-4" /> Send an Inquiry
                </a>
              </Button>
              {vendor.instagram && (
                <Button asChild variant="secondary" className="w-full">
                  <a
                    href={`https://instagram.com/${vendor.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow ${vendor.name} on Instagram`}
                  >
                    <Instagram className="mr-2 h-4 w-4" /> Check us on
                    Instagram
                  </a>
                </Button>
              )}
              <Button
                asChild
                variant="secondary"
                className="w-full bg-green-500 hover:bg-green-600 text-white"
              >
                <a
                  href={`https://wa.me/${vendor.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Contact ${vendor.name} on WhatsApp`}
                >
                  <MessageCircle className="mr-2 h-4 w-4" /> Chat on WhatsApp
                </a>
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
