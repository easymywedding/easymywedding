
'use client';
import { vendorCategories, vendors } from '@/lib/data';
import type { Vendor } from '@/lib/types';
import { VendorCard } from '@/components/vendor-card';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function VendorCategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const { category: categorySlug } = params;

  const categoryDetails = vendorCategories.find(
    (cat) => cat.slug === categorySlug
  );

  const filteredVendors = vendors.filter(
    (vendor) => vendor.categorySlug === categorySlug
  );

  if (!categoryDetails) {
    notFound();
  }

  return (
    <div className="container py-12 md:py-16">
      <div className="mb-8">
        <Link
          href="/vendors"
          className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Categories
        </Link>
      </div>

      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          {categoryDetails.name}
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          {`Browse through the best ${categoryDetails.name.toLowerCase()} for your special day.`}
        </p>
      </div>

      {filteredVendors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVendors.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <h2 className="text-2xl font-semibold text-muted-foreground">
            No vendors found in this category yet.
          </h2>
          <p className="mt-2 text-muted-foreground">
            Check back soon or register your business to be the first!
          </p>
        </div>
      )}
    </div>
  );
}
