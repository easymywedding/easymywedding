
'use client';

import ImageWithFallback from './image-with-fallback';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Vendor } from '@/lib/types';
import { getImageById } from '@/lib/placeholder-images';
import Link from 'next/link';

interface VendorCardProps {
  vendor: Vendor;
}

export function VendorCard({ vendor }: VendorCardProps) {
  const vendorImage = getImageById(vendor.imageId);

  return (
    <Link href={`/vendors/${vendor.categorySlug}/${vendor.id}`} className="group">
      <Card className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-2xl h-full">
        <CardHeader className="p-0 relative">
          <div className="overflow-hidden rounded-t-lg">
            {vendorImage && (
              <ImageWithFallback
                src={vendorImage.imageUrl}
                alt={vendorImage.description}
                width={400}
                height={300}
                className="object-cover w-full h-56 transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={vendorImage.imageHint}
              />
            )}
          </div>
          {vendor.promotion && (
             <div className="absolute top-2 right-2 bg-red-600 text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-lg -rotate-12 transform">
              {vendor.promotion}
            </div>
          )}
        </CardHeader>
        <CardContent className="p-6 flex-grow">
          <p className="text-sm font-semibold text-primary">{vendor.service}</p>
          <CardTitle className="font-headline text-2xl mt-1 leading-tight">
            {vendor.name}
          </CardTitle>
          <CardDescription className="mt-2">{vendor.priceRange}</CardDescription>
        </CardContent>
        <CardFooter className="p-6 pt-0">
          <div className="text-sm font-medium text-primary group-hover:underline">
            View Details &rarr;
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
