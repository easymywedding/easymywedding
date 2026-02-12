
'use client';
import ImageWithFallback from '@/components/image-with-fallback';
import Link from 'next/link';
import { vendorCategoriesPage } from '@/lib/data';
import { getImageById } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';
import React, { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useRouter } from 'next/navigation';

type DialogState = {
  isOpen: boolean;
  title: string;
  description: string;
  purchaseHref?: string;
  rentalHref?: string;
};

export default function VendorsPage() {
  const router = useRouter();
  const [dialogState, setDialogState] = useState<DialogState>({
    isOpen: false,
    title: '',
    description: '',
  });

  const handleCategoryClick = (
    e: React.MouseEvent,
    category: (typeof vendorCategoriesPage)[0]
  ) => {
    if (category.hasOptions) {
      e.preventDefault();
      setDialogState({
        isOpen: true,
        title: `Select an option for ${category.title}`,
        description: `Are you looking to purchase new items or rent them for your special day?`,
        purchaseHref: category.href,
        rentalHref: category.rentalHref,
      });
    }
  };

  const handleNavigation = (href?: string) => {
    if (href) {
      router.push(href);
    }
    setDialogState({ isOpen: false, title: '', description: '' });
  };

  return (
    <div className="container py-8 md:py-16">
      <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
        <h1 className="font-headline text-3xl md:text-5xl font-bold">
          Find Your Perfect Vendor
        </h1>
        <p className="mt-3 text-muted-foreground text-base md:text-lg">
          Browse through our curated categories to find the professionals who
          will bring your wedding day to life.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {vendorCategoriesPage.map((category) => {
          const categoryImage = getImageById(category.imageId);
          return (
            <Link
              key={category.title}
              href={category.href}
              className="group"
              onClick={(e) => handleCategoryClick(e, category)}
            >
              <Card className="relative overflow-hidden rounded-lg shadow-sm transition-all duration-300 h-64 md:h-80 hover:shadow-2xl cursor-pointer">
                {categoryImage && (
                  <ImageWithFallback
                    src={categoryImage.imageUrl}
                    alt={categoryImage.description}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={categoryImage.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-black/60" />
                <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-end text-white">
                  <h2 className="font-headline text-2xl md:text-3xl font-bold">
                    {category.title}
                  </h2>
                  <div className="mt-2 md:mt-4 transition-all duration-300 md:opacity-0 md:group-hover:opacity-100 transform md:translate-y-4 md:group-hover:translate-y-0">
                    <p className="text-neutral-200 text-sm md:text-base mt-1 max-w-xs">
                      {category.description}
                    </p>
                    <div className="mt-3 md:mt-4 flex items-center font-semibold text-primary text-sm md:text-base">
                      Explore{' '}
                      <ChevronRight className="h-4 w-4 md:h-5 md:w-5 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
      <AlertDialog
        open={dialogState.isOpen}
        onOpenChange={(isOpen) =>
          setDialogState((prev) => ({ ...prev, isOpen }))
        }
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{dialogState.title}</AlertDialogTitle>
            <AlertDialogDescription>
              {dialogState.description}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col gap-2 sm:flex-row">
            <AlertDialogAction
              className="w-full sm:w-auto"
              onClick={() => handleNavigation(dialogState.rentalHref)}
            >
              Rental
            </AlertDialogAction>
            <AlertDialogAction
              className="w-full sm:w-auto"
              onClick={() => handleNavigation(dialogState.purchaseHref)}
            >
              Purchase
            </AlertDialogAction>
            <AlertDialogCancel className="w-full sm:w-auto">Cancel</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
