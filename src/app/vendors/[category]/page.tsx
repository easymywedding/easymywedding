
'use client';
import { vendorCategories, vendors } from '@/lib/data';
import type { Vendor } from '@/lib/types';
import { notFound } from 'next/navigation';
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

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

  const categoryDetails = vendorCategories.find(
    (cat) => cat.slug === categorySlug
  );

  const filteredVendors = useMemo(() => {
    let initialVendors = vendors.filter(
        (vendor) => vendor.categorySlug === categorySlug
    );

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

  }, [categorySlug, sortOrder]);

  if (!categoryDetails) {
    notFound();
  }

  const getListingTypeVariant = (listingType?: 'Free' | 'Premium' | 'Sponsored') => {
    switch (listingType) {
      case 'Sponsored': return 'default';
      case 'Premium': return 'secondary';
      default: return 'outline';
    }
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

      {filteredVendors.length > 0 ? (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Vendor Name</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Listing Type</TableHead>
                        <TableHead>Rank</TableHead>
                        <TableHead>Starting Price</TableHead>
                        <TableHead></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredVendors.map((vendor) => (
                        <TableRow key={vendor.id}>
                            <TableCell className="font-medium">{vendor.name}</TableCell>
                            <TableCell>{vendor.location}</TableCell>
                            <TableCell>
                                <Badge variant={getListingTypeVariant(vendor.listingType)}>
                                    {vendor.listingType || 'Free'}
                                </Badge>
                            </TableCell>
                            <TableCell>{vendor.priorityRank || '-'}</TableCell>
                            <TableCell>{vendor.priceRange.split('-')[0].trim()}</TableCell>
                            <TableCell className="text-right">
                                <Button asChild variant="outline" size="sm">
                                    <Link href={`/vendors/${vendor.categorySlug}/${vendor.id}`}>View Profile</Link>
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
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
