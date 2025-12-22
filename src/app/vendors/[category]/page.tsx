
'use client';
import { vendorCategories } from '@/lib/data';
import type { Vendor } from '@/lib/types';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowDownUp } from 'lucide-react';
import { useState, useMemo } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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

export default function VendorCategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const { category: categorySlug } = params;
  const [sortOrder, setSortOrder] = useState('default');
  const firestore = useFirestore();

  const categoryDetails = vendorCategories.find(
    (cat) => cat.slug === categorySlug
  );

  const vendorsQuery = useMemoFirebase(() => {
    if (!firestore || !categoryDetails) return null;
    return query(
      collection(firestore, 'vendors'),
      where('category', '==', categoryDetails.name),
      where('status', '==', 'Approved')
    );
  }, [firestore, categoryDetails]);

  const { data: vendors, isLoading } = useCollection<Vendor>(vendorsQuery);

  const sortedVendors = useMemo(() => {
    if (!vendors) return [];

    let initialVendors = [...vendors];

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
        if (aRank !== bRank) return 0; // Keep primary sort
        return getMinPrice(a.priceRange) - getMinPrice(b.priceRange);
      });
    } else if (sortOrder === 'price-desc') {
      initialVendors.sort((a, b) => {
        const aListingValue = listingOrder[a.listingType || 'Free'];
        const bListingValue = listingOrder[b.listingType || 'Free'];
        if (aListingValue !== bListingValue) return 0; // Keep primary sort
        const aRank = a.priorityRank ?? 999;
        const bRank = b.priorityRank ?? 999;
        if (aRank !== bRank) return 0; // Keep primary sort
        return getMinPrice(b.priceRange) - getMinPrice(a.priceRange);
      });
    }
    
    return initialVendors;

  }, [vendors, sortOrder]);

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

      <div className="text-center max-w-2xl mx-auto mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          {categoryDetails.name}
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          {`Browse through the best ${categoryDetails.name.toLowerCase()} for your special day.`}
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

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-96 w-full" />)}
        </div>
      ) : sortedVendors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedVendors.map((vendor) => (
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
