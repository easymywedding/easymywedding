
'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Star, Check, X, Shield, Trash2, BadgeCheck } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Review, Vendor, ReviewStatus } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { vendors as initialVendors } from '@/lib/data'; // Using static data

type ReviewWithVendor = Review & {
  vendorName: string;
  vendorCategory: string;
  vendorId: string;
};

export default function ReviewsPage() {
  const [vendors, setVendors] = useState<Vendor[]>(initialVendors);
  const { toast } = useToast();

  const allReviews: ReviewWithVendor[] = useMemo(() => {
    return vendors.flatMap(vendor => 
        (vendor.reviewsData || []).map(review => ({
            ...review,
            vendorName: vendor.name || 'Unknown Vendor',
            vendorCategory: vendor.category || 'N/A',
            vendorId: vendor.id,
            status: review.status || 'pending', // Default to pending if no status
        }))
    );
  }, [vendors]);

  const handleStatusChange = (vendorId: string, reviewId: string, newStatus: ReviewStatus) => {
    setVendors(currentVendors => 
      currentVendors.map(vendor => {
        if (vendor.id === vendorId) {
          return {
            ...vendor,
            reviewsData: vendor.reviewsData?.map(review => 
              review.id === reviewId ? { ...review, status: newStatus } : review
            )
          };
        }
        return vendor;
      })
    );
    toast({
      title: 'Review Status Updated',
      description: `The review has been marked as "${newStatus}".`,
    });
  };

  const handleDeleteReview = (vendorId: string, reviewId: string) => {
    setVendors(currentVendors => 
      currentVendors.map(vendor => {
        if (vendor.id === vendorId) {
          return {
            ...vendor,
            reviewsData: vendor.reviewsData?.filter(review => review.id !== reviewId)
          };
        }
        return vendor;
      })
    );
    toast({
      variant: 'destructive',
      title: 'Review Deleted',
      description: 'The review has been permanently removed.',
    });
  };

  const getStatusVariant = (status: ReviewStatus) => {
    switch (status) {
      case 'approved': return 'default';
      case 'pending': return 'secondary';
      case 'rejected': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="min-h-screen bg-muted/40">
      <main className="flex-1 p-4 sm:px-6 sm:py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-headline text-4xl md:text-5xl font-bold">
              Review Management
            </h1>
            <p className="text-muted-foreground mt-2">Moderate and manage all user reviews.</p>
            <div className="mt-4">
              <Button variant="outline" asChild>
                <Link href="/admin/dashboard">Back to Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>All User Reviews</CardTitle>
            <CardDescription>A list of all reviews submitted on the platform.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Review</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allReviews.map((review) => (
                    <TableRow key={review.id}>
                      <TableCell className="font-medium">{review.vendorName}</TableCell>
                      <TableCell><Badge variant="outline">{review.vendorCategory}</Badge></TableCell>
                      <TableCell>{review.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">{review.review}</TableCell>
                      <TableCell>{new Date(review.date).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(review.status!)}>{review.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Toggle menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onSelect={() => handleStatusChange(review.vendorId, review.id, 'approved')}>
                              <Check className="mr-2 h-4 w-4" /> Approve
                            </DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => handleStatusChange(review.vendorId, review.id, 'rejected')}>
                              <X className="mr-2 h-4 w-4" /> Reject
                            </DropdownMenuItem>
                            <DropdownMenuItem disabled>
                              <BadgeCheck className="mr-2 h-4 w-4" /> Mark as Verified
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive" onSelect={() => handleDeleteReview(review.vendorId, review.id)}>
                              <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
