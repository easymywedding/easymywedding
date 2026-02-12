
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
import { ArrowRight, MapPin, Star } from 'lucide-react';
import { Badge } from './ui/badge';
import { vendorCategories } from '@/lib/data';

interface VendorCardProps {
  vendor: Vendor;
}

export function VendorCard({ vendor }: VendorCardProps) {
  const shortAbout = vendor.about ? vendor.about.substring(0, 100) + (vendor.about.length > 100 ? '...' : '') : 'No description available.';
  
  const findCategory = vendorCategories.find(cat => cat.name === vendor.category);
  const categorySlug = vendor.categorySlug || findCategory?.slug;
  const linkIdentifier = vendor.slug || vendor.id;
  
  return (
    <Link href={categorySlug && linkIdentifier ? `/vendors/${categorySlug}/${linkIdentifier}` : '#'} className="group h-full">
      <Card className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-lg h-full border shadow-sm">
        <CardHeader className="p-0 relative">
          <div className="aspect-video md:aspect-[4/3] w-full overflow-hidden rounded-t-lg">
            {vendor.businessLogo && (
              <ImageWithFallback
                src={vendor.businessLogo.url}
                alt={vendor.businessName || 'Vendor'}
                fill
                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
              />
            )}
          </div>
          {vendor.promotion && (
             <div className="absolute top-2 left-2 bg-green-600 text-white text-[10px] md:text-xs font-bold px-2 py-0.5 md:py-1 rounded shadow-sm">
              {vendor.promotion}
            </div>
          )}
        </CardHeader>
        <CardContent className="p-4 md:p-6 flex-grow flex flex-col">
           <Badge variant="outline" className="mb-1.5 md:mb-2 w-fit text-[10px] md:text-xs">{vendor.category}</Badge>
          <CardTitle className="font-headline text-lg md:text-xl mt-0.5 md:mt-1 leading-tight group-hover:text-primary transition-colors line-clamp-2">
            {vendor.businessName}
          </CardTitle>
          <div className="mt-1.5 md:mt-2 flex flex-wrap items-center gap-x-3 md:gap-x-4 gap-y-1 text-xs md:text-sm text-muted-foreground">
             {vendor.city && (
                <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 md:w-3.5 md:h-3.5" />
                    <span>{vendor.city}</span>
                </div>
            )}
            {vendor.rating && (
                <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 md:w-3.5 md:h-3.5 text-accent" fill="hsl(var(--accent))" />
                    <span className="font-semibold">{vendor.rating}</span>
                    <span className="text-[10px] md:text-xs">({vendor.reviews} reviews)</span>
                </div>
            )}
          </div>
           {vendor.priceRange && (
            <p className="mt-2 md:mt-3 font-semibold text-foreground text-sm md:text-base">{vendor.priceRange}</p>
          )}
          <CardDescription className="mt-2 md:mt-3 text-xs md:text-sm text-muted-foreground flex-grow line-clamp-3">
            {shortAbout}
          </CardDescription>
        </CardContent>
        <CardFooter className="p-4 md:p-6 pt-0 border-t bg-muted/10">
           <div className="flex items-center text-xs md:text-sm font-semibold text-primary group-hover:underline">
            Learn More <ArrowRight className="ml-1.5 md:ml-2 h-3.5 w-3.5 md:h-4 md:w-4" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
