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
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Badge } from './ui/badge';

interface VendorCardProps {
  vendor: Vendor;
}

export function VendorCard({ vendor }: VendorCardProps) {
  const shortAbout = vendor.about ? vendor.about.substring(0, 100) + (vendor.about.length > 100 ? '...' : '') : 'No description available.';

  return (
    <Link href={`/vendors/${vendor.categorySlug}/${vendor.id}`} className="group h-full">
      <Card className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl h-full">
        <CardHeader className="p-0 relative">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-t-lg">
            {vendor.businessLogo && (
              <ImageWithFallback
                src={vendor.businessLogo.url}
                alt={vendor.name || 'Vendor'}
                fill
                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
              />
            )}
          </div>
          {vendor.promotion && (
             <div className="absolute top-2 right-2 bg-red-600 text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-lg -rotate-12 transform">
              {vendor.promotion}
            </div>
          )}
        </CardHeader>
        <CardContent className="p-6 flex-grow flex flex-col">
          <Badge variant="outline" className="mb-2 w-fit">{vendor.service}</Badge>
          <CardTitle className="font-headline text-2xl mt-1 leading-tight group-hover:text-primary transition-colors">
            {vendor.name}
          </CardTitle>
          <CardDescription className="mt-3 text-base text-muted-foreground flex-grow">
            {shortAbout}
          </CardDescription>
        </CardContent>
        <CardFooter className="p-6 pt-0">
           <div className="flex items-center text-sm font-semibold text-primary group-hover:underline">
            Learn More <ArrowRight className="ml-2 h-4 w-4" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
