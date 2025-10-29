'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { vendorCategories, vendors } from '@/lib/data';
import { VendorCard } from '@/components/vendor-card';
import { Search } from 'lucide-react';

function SearchResults() {
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get('category');
  const city = searchParams.get('city');

  const categoryDetails = vendorCategories.find(
    (cat) => cat.slug === categorySlug
  );

  const filteredVendors = vendors.filter((vendor) => {
    const categoryMatch = categorySlug ? vendor.categorySlug === categorySlug : true;
    const cityMatch = city
      ? vendor.location.toLowerCase().includes(city.toLowerCase()) || vendor.location === "All Kerala"
      : true;
    return categoryMatch && cityMatch;
  });

  const getTitle = () => {
    if (categoryDetails && city) {
      return `Showing ${categoryDetails.name} in ${city}`;
    }
    if (categoryDetails) {
      return `Showing all ${categoryDetails.name}`;
    }
    if (city) {
      return `Showing all vendors in ${city}`;
    }
    return 'All Vendors';
  };

  return (
    <div className="container py-12 md:py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          {getTitle()}
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          {`Found ${filteredVendors.length} vendor(s) matching your criteria.`}
        </p>
      </div>

      {filteredVendors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVendors.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg flex flex-col items-center">
            <Search className='w-16 h-16 text-muted-foreground mb-4' />
          <h2 className="text-2xl font-semibold text-muted-foreground">
            No vendors found.
          </h2>
          <p className="mt-2 text-muted-foreground">
            Try adjusting your search criteria or browse our categories.
          </p>
        </div>
      )}
    </div>
  );
}


export default function SearchPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SearchResults />
        </Suspense>
    )
}

    