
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
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { vendorCategories } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { collection, updateDoc, doc } from 'firebase/firestore';

type ReviewWithVendor = Review & {
  vendorName: string;
  vendorCategory: string;
  vendorId: string;
};

export default function ReviewsPage() {
  const firestore = useFirestore();
  const { data: vendors, isLoading: areVendorsLoading } = useCollection<Vendor>(useMemoFirebase(() => firestore ? collection(firestore, 'vendors') : null, [firestore]));
  const { toast } = useToast();
  const [filters, setFilters] = useState({
    vendorName: '',
    category: '',
    rating: '',
    status: '',
  });

  const allReviews: ReviewWithVendor[] = useMemo(() => {
    if (!vendors) return [];
    return vendors.flatMap(vendor => 
        (vendor.reviewsData || []).map(review => ({
            ...review,
            vendorName: vendor.businessName || 'Unknown Vendor',
            vendorCategory: vendor.category || 'N/A',
            vendorId: vendor.id,
            status: review.status || 'pending', // Default to pending if no status
        }))
    );
  }, [vendors]);

  const filteredReviews = useMemo(() => {
    return allReviews.filter(review => {
      const vendorNameMatch = filters.vendorName ? review.vendorName.toLowerCase().includes(filters.vendorName.toLowerCase()) : true;
      const categoryMatch = filters.category ? review.vendorCategory === filters.category : true;
      const ratingMatch = filters.rating ? review.rating === parseInt(filters.rating, 10) : true;
      const statusMatch = filters.status ? review.status === filters.status : true;
      return vendorNameMatch && categoryMatch && ratingMatch && statusMatch;
    });
  }, [allReviews, filters]);

  const handleFilterChange = (field: keyof typeof filters, value: string) => {
    const effectiveValue = value === 'all' ? '' : value;
    setFilters(prev => ({ ...prev, [field]: effectiveValue }));
  };

  const clearFilters = () => {
    setFilters({ vendorName: '', category: '', rating: '', status: '' });
  };
  
  const isFiltered = Object.values(filters).some(value => value !== '');

  const handleStatusChange = async (vendorId: string, reviewId: string, newStatus: ReviewStatus) => {
    if (!firestore || !vendors) return;
    const vendorDocRef = doc(firestore, 'vendors', vendorId);
    const vendor = vendors.find(v => v.id === vendorId);
    if (!vendor) return;

    const updatedReviews = vendor.reviewsData?.map(review => 
      review.id === reviewId ? { ...review, status: newStatus } : review
    );

    try {
        await updateDoc(vendorDocRef, { reviewsData: updatedReviews });
        toast({
          title: 'Review Status Updated',
          description: `The review has been marked as "${newStatus}".`,
        });
    } catch (error) {
        console.error(error);
        toast({ variant: 'destructive', title: 'Error updating review' });
    }
  };

  const handleDeleteReview = async (vendorId: string, reviewId: string) => {
    if (!firestore || !vendors) return;
    const vendorDocRef = doc(firestore, 'vendors', vendorId);
    const vendor = vendors.find(v => v.id === vendorId);
    if (!vendor) return;

    const updatedReviews = vendor.reviewsData?.filter(review => review.id !== reviewId);
    
    try {
        await updateDoc(vendorDocRef, { reviewsData: updatedReviews });
        toast({
          variant: 'destructive',
          title: 'Review Deleted',
          description: 'The review has been permanently removed.',
        });
    } catch (error) {
        console.error(error);
        toast({ variant: 'destructive', title: 'Error deleting review' });
    }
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
            <CardDescription>A list of all reviews submitted on the platform. Use the filters to narrow your search.</CardDescription>
            <div className="flex flex-wrap items-center gap-2 pt-4">
                <Input
                    placeholder="Filter by vendor name..."
                    value={filters.vendorName}
                    onChange={(e) => handleFilterChange('vendorName', e.target.value)}
                    className="h-8 w-full sm:w-[150px] lg:w-[250px]"
                />
                 <Select value={filters.category || 'all'} onValueChange={(value) => handleFilterChange('category', value)}>
                    <SelectTrigger className="h-8 w-full sm:w-[150px]">
                        <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {vendorCategories.filter(cat => !cat.hidden).map(cat => (
                            <SelectItem key={cat.slug} value={cat.name}>{cat.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                 <Select value={filters.rating || 'all'} onValueChange={(value) => handleFilterChange('rating', value)}>
                    <SelectTrigger className="h-8 w-full sm:w-[120px]">
                        <SelectValue placeholder="Rating" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Ratings</SelectItem>
                        {[5, 4, 3, 2, 1].map(r => (
                            <SelectItem key={r} value={String(r)}>{r} Star{r > 1 ? 's' : ''}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                 <Select value={filters.status || 'all'} onValueChange={(value) => handleFilterChange('status', value)}>
                    <SelectTrigger className="h-8 w-full sm:w-[120px]">
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                </Select>
                 {isFiltered && (
                    <Button variant="ghost" onClick={clearFilters} className="h-8 px-2 lg:px-3">
                        Reset
                        <X className="ml-2 h-4 w-4" />
                    </Button>
                )}
            </div>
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
                  {areVendorsLoading ? (
                      <TableRow><TableCell colSpan={8} className="h-24 text-center">Loading reviews...</TableCell></TableRow>
                  ) : filteredReviews.length > 0 ? filteredReviews.map((review) => (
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
                  )) : (
                    <TableRow>
                      <TableCell colSpan={8} className="h-24 text-center">
                        No reviews found matching your criteria.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
