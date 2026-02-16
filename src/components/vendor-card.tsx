
'use client';

import ImageWithFallback from './image-with-fallback';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import type { Vendor } from '@/lib/types';
import Link from 'next/link';
import { ArrowRight, Star, MapPin } from 'lucide-react';
import { Badge } from './ui/badge';
import { vendorCategories } from '@/lib/data';

interface VendorCardProps {
  vendor: Vendor;
}

export function VendorCard({ vendor }: VendorCardProps) {
  const findCategory = vendorCategories.find(cat => cat.name === vendor.category);
  const categorySlug = vendor.categorySlug || findCategory?.slug;
  const linkIdentifier = vendor.slug || vendor.id;
  
  return (
    <Link href={categorySlug && linkIdentifier ? `/vendors/${categorySlug}/${linkIdentifier}` : '#'} className="group block relative h-[400px] overflow-hidden rounded-2xl shadow-md transition-all duration-500 hover:shadow-2xl">
      <div className="absolute inset-0 z-0">
        {vendor.businessLogo && (
          <ImageWithFallback
            src={vendor.businessLogo.url}
            alt={vendor.businessName || 'Vendor'}
            fill
            className="object-cover transition-transform duration-700 scale-100 group-hover:scale-110 group-hover:blur-[2px]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
      </div>

      {/* Resting State Content */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end p-6 transition-all duration-500 group-hover:translate-y-[-20px] group-hover:opacity-0">
        <Badge className="w-fit mb-2 bg-white/20 backdrop-blur-md border-none text-white hover:bg-white/30">
          {vendor.category}
        </Badge>
        <h3 className="font-headline text-2xl font-bold text-white mb-1">
          {vendor.businessName}
        </h3>
        <div className="flex items-center gap-3 text-white/80">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="font-semibold text-sm">{vendor.rating || 0}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            <span className="text-sm">{vendor.city}</span>
          </div>
        </div>
      </div>

      {/* Hover State Content */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-8 text-center opacity-0 translate-y-10 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
        <h3 className="font-headline text-2xl font-bold text-white mb-4">
          {vendor.businessName}
        </h3>
        <p className="text-white/90 text-sm mb-6 line-clamp-3 leading-relaxed">
          {vendor.about || vendor.description || "Discover premium services for your perfect wedding day."}
        </p>
        <div className="text-white font-semibold text-lg mb-6">
          {vendor.priceRange || "Price on request"}
        </div>
        <div className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-bold shadow-xl transition-transform hover:scale-105 active:scale-95">
          Learn More
          <ArrowRight className="h-4 w-4" />
        </div>
      </div>

      {vendor.promotion && (
        <div className="absolute top-4 left-4 z-30 bg-primary text-white text-[10px] uppercase tracking-widest font-black px-3 py-1 rounded-full shadow-lg">
          {vendor.promotion}
        </div>
      )}
    </Link>
  );
}
