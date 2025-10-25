'use client';
import Image from 'next/image';
import Link from 'next/link';
import { vendorCategoriesPage } from '@/lib/data';
import { getImageById } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import { ChevronDown } from 'lucide-react';

export default function VendorsPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="flex justify-between items-center mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">
          Wedding Categories
        </h1>
        <Link
          href="/vendors"
          className="text-primary font-semibold flex items-center"
        >
          View all Categories <ChevronDown className="h-4 w-4 ml-1 rotate-[-90deg]" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {vendorCategoriesPage.map((category, index) => {
          const categoryImage = getImageById(category.imageId);
          return (
            <Link key={category.title} href={category.href}>
              <Card
                className="group relative overflow-hidden rounded-lg shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                style={{ backgroundColor: category.bgColor }}
              >
                <div className="p-6 md:p-8 flex justify-between items-start">
                  <div className="z-10">
                    <h2 className="font-headline text-2xl font-bold text-gray-800 flex items-center">
                      {category.title} <ChevronDown className="h-5 w-5 ml-1" />
                    </h2>
                    <p className="text-gray-600 mt-1 max-w-[200px]">
                      {category.description}
                    </p>
                  </div>
                  {categoryImage && (
                    <div
                      className="absolute right-0 top-0 h-full w-2/3"
                      style={{
                        clipPath: 'circle(60% at 90% 45%)',
                      }}
                    >
                      <Image
                        src={categoryImage.imageUrl}
                        alt={categoryImage.description}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={categoryImage.imageHint}
                      />
                    </div>
                  )}
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
