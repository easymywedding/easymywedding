'use client';
import Image from 'next/image';
import Link from 'next/link';
import { vendorCategoriesPage } from '@/lib/data';
import { getImageById } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';

export default function VendorsPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          Find Your Perfect Vendor
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Browse through our curated categories to find the professionals who will bring your wedding day to life.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {vendorCategoriesPage.map((category) => {
          const categoryImage = getImageById(category.imageId);
          return (
            <Link key={category.title} href={category.href} className="group">
              <Card
                className="relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 h-80 hover:shadow-2xl"
              >
                {categoryImage && (
                  <Image
                    src={categoryImage.imageUrl}
                    alt={categoryImage.description}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={categoryImage.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-black/60" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                    <h2 className="font-headline text-3xl font-bold">
                      {category.title}
                    </h2>
                  <div className="mt-4 transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                    <p className="text-neutral-200 mt-1 max-w-xs">
                      {category.description}
                    </p>
                    <div className="mt-4 flex items-center font-semibold text-primary">
                      Explore <ChevronRight className="h-5 w-5 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
