'use client';

import Image from 'next/image';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar as CalendarIcon, Mail } from 'lucide-react';
import type { Vendor } from '@/lib/data';
import { getImageById } from '@/lib/placeholder-images';
import { WhatsappIcon } from '@/components/icons/whatsapp-icon';

interface VendorCardProps {
  vendor: Vendor;
}

export function VendorCard({ vendor }: VendorCardProps) {
  const vendorImage = getImageById(vendor.imageId);
  const [date, setDate] = useState<Date | undefined>();

  const bookedStyle = {
    backgroundColor: 'hsl(var(--destructive))',
    color: 'hsl(var(--destructive-foreground))',
    opacity: '0.8',
  };

  return (
    <Card className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-lg group">
      <CardHeader className="p-0 relative">
        <div className="overflow-hidden">
          {vendorImage && (
            <Image
              src={vendorImage.imageUrl}
              alt={vendorImage.description}
              width={400}
              height={300}
              className="object-cover w-full h-56 transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={vendorImage.imageHint}
            />
          )}
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <p className="text-sm font-semibold text-primary">{vendor.service}</p>
        <CardTitle className="font-headline text-2xl mt-1">
          {vendor.name}
        </CardTitle>
        <CardDescription className="mt-2">{vendor.priceRange}</CardDescription>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-full">
              <CalendarIcon className="mr-2 h-4 w-4" />
              Check Availability
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              initialFocus
              modifiers={{
                booked: vendor.bookedDays,
                available: { dayOfWeek: [0, 1, 2, 3, 4, 5, 6] },
              }}
              modifiersStyles={{
                booked: bookedStyle,
                available: {
                  backgroundColor: 'hsla(140, 60%, 92%, 1)',
                  color: 'hsl(var(--foreground))',
                },
              }}
              disabled={(date) =>
                vendor.bookedDays.some(
                  (bookedDate) =>
                    date.getFullYear() === bookedDate.getFullYear() &&
                    date.getMonth() === bookedDate.getMonth() &&
                    date.getDate() === bookedDate.getDate()
                )
              }
              styles={{
                day: {
                  borderRadius: '9999px',
                },
              }}
            />
          </PopoverContent>
        </Popover>
        <Button asChild size="icon" className="shrink-0" variant="outline">
          <a
            href={`https://wa.me/${vendor.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Contact ${vendor.name} on WhatsApp`}
          >
            <WhatsappIcon className="h-5 w-5" />
          </a>
        </Button>
        <Button asChild size="icon" className="shrink-0">
          <a
            href={`mailto:${vendor.contact}`}
            aria-label={`Contact ${vendor.name}`}
          >
            <Mail className="h-4 w-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
