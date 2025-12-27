
'use client';

import { Suspense, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { vendorCategories } from '@/lib/data';
import { Search, ArrowDownUp } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Vendor } from '@/lib/types';
import { VendorCard } from '@/components/vendor-card';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

// Helper to parse price string like "₹50,000 - ₹1,50,000" into a number
const getMinPrice = (priceRange: string): number => {
    if (!priceRange) return Infinity;
    const numericString = priceRange.replace(/[^0-9-]/g, '').split('-')[0];
    const price = parseInt(numericString, 10);
    return isNaN(price) ? Infinity : price;
};

const listingOrder: Record<string, number> = { 'Sponsored': 1, 'Premium': 2, 'Free': 3 };

function SearchResults() {
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get('category');
  const city = searchParams.get('city');
  const searchTerm = searchParams.get('q');
  const [sortOrder, setSortOrder] = useState('default');
  const firestore = useFirestore();

  const categoryDetails = vendorCategories.find(
    (cat) => cat.slug === categorySlug
  );

  const vendorsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    let q = query(collection(firestore, 'vendors'), where('status', '==', 'Approved'));

    if (categorySlug) {
        q = query(q, where('categorySlug', '==', categorySlug));
    }
    if (city) {
        q = query(q, where('city', '==', city));
    }
    // Note: Firestore does not support full-text search on its own. 
    // A simple "includes" search like this requires a dedicated search service like Algolia or Typesense.
    // We will filter client-side for the search term as a fallback.
    
    return q;
  }, [firestore, categorySlug, city]);

  const { data: vendors, isLoading } = useCollection<Vendor>(vendorsQuery);


  const filteredVendors = useMemo(() => {
    if (!vendors) return [];
    
    let clientFilteredVendors = vendors;
    if (searchTerm) {
        clientFilteredVendors = vendors.filter(vendor => 
            vendor.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            vendor.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    let initialVendors: Vendor[] = [...clientFilteredVendors];

    // Primary sort by listing type, then by priority rank, then by rating
    initialVendors.sort((a, b) => {
        const aListingValue = listingOrder[a.listingType || 'Free'];
        const bListingValue = listingOrder[b.listingType || 'Free'];
        
        if (aListingValue !== bListingValue) {
            return aListingValue - bListingValue;
        }

        const aRank = a.priorityRank ?? 999;
        const bRank = b.priorityRank ?? 999;

        if(aRank !== bRank) {
            return aRank - bRank;
        }
        
        return (b.rating || 0) - (a.rating || 0);
    });

    if (sortOrder === 'price-asc') {
      initialVendors.sort((a, b) => {
        const aListingValue = listingOrder[a.listingType || 'Free'];
        const bListingValue = listingOrder[b.listingType || 'Free'];
        if (aListingValue !== bListingValue) return 0; // Keep primary sort
        const aRank = a.priorityRank ?? 999;
        const bRank = b.priorityRank ?? 999;
        if (aRank !== bRank) return 0;
        return getMinPrice(a.priceRange) - getMinPrice(b.priceRange);
      });
    } else if (sortOrder === 'price-desc') {
      initialVendors.sort((a, b) => {
        const aListingValue = listingOrder[a.listingType || 'Free'];
        const bListingValue = listingOrder[b.listingType || 'Free'];
        if (aListingValue !== bListingValue) return 0; // Keep primary sort
        const aRank = a.priorityRank ?? 999;
        const bRank = b.priorityRank ?? 999;
        if (aRank !== bRank) return 0;
        return getMinPrice(b.priceRange) - getMinPrice(a.priceRange);
      });
    }
    
    return initialVendors;
  }, [vendors, searchTerm, sortOrder]);


  const title = `Showing ${categoryDetails ? `${categoryDetails.name} ` : ''}${categoryDetails && city ? 'in ' : ''}${city || ''}`;
  const searchTitle = searchTerm ? `Results for "${searchTerm}"` : title;

  if (isLoading) {
    return (
        <div className="container py-12 md:py-16">
            <Skeleton className="h-10 w-1/2 mx-auto mb-4" />
            <Skeleton className="h-6 w-1/3 mx-auto mb-12" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-96 w-full" />)}
            </div>
        </div>
    )
  }

  return (
    <div className="container py-12 md:py-16">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          {categorySlug || city || searchTerm ? searchTitle : 'All Vendors'}
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          {`Found ${filteredVendors.length} vendor(s) matching your criteria.`}
        </p>
      </div>

       <div className="flex justify-end mb-8">
        <div className="flex items-center gap-2">
            <ArrowDownUp className="h-4 w-4 text-muted-foreground" />
            <Select onValueChange={setSortOrder} value={sortOrder}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Default</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
        </div>
      </div>

      {filteredVendors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
