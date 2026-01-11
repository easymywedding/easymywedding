
'use client';
import { useUser, useDoc, useMemoFirebase, useFirestore, useCollection } from '@/firebase';
import { doc, collection, query, where, documentId } from 'firebase/firestore';
import { useMemo } from 'react';
import type { Vendor, BookingRequest } from '@/lib/types';
import { VendorCard } from '@/components/vendor-card';
import { HeartHandshake, Hourglass, XCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type GroupedVendors = {
  [key: string]: Vendor[];
};

export default function MyTeamPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const requestsQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
      collection(firestore, 'bookingRequests'), 
      where('customerId', '==', user.uid)
    );
  }, [user, firestore]);

  const { data: bookingRequests, isLoading: areRequestsLoading } = useCollection<BookingRequest>(requestsQuery);

  const confirmedVendorIds = useMemo(() => bookingRequests?.filter(req => req.status === 'confirmed').map(req => req.vendorId) || [], [bookingRequests]);
  const pendingVendorIds = useMemo(() => bookingRequests?.filter(req => req.status === 'pending').map(req => req.vendorId) || [], [bookingRequests]);
  const rejectedVendorIds = useMemo(() => bookingRequests?.filter(req => req.status === 'rejected').map(req => req.vendorId) || [], [bookingRequests]);

  const allVendorIds = useMemo(() => {
      const allIds = [...confirmedVendorIds, ...pendingVendorIds, ...rejectedVendorIds];
      return [...new Set(allIds)]; // Get unique IDs
  }, [confirmedVendorIds, pendingVendorIds, rejectedVendorIds]);


  const vendorsQuery = useMemoFirebase(() => {
    if (!firestore || allVendorIds.length === 0) return null;
    return query(collection(firestore, 'vendors'), where(documentId(), 'in', allVendorIds));
  }, [firestore, allVendorIds]);

  const { data: vendors, isLoading: areVendorsLoading } = useCollection<Vendor>(vendorsQuery);

  const vendorsMap = useMemo(() => {
      if (!vendors) return new Map();
      return new Map(vendors.map(vendor => [vendor.id, vendor]));
  }, [vendors]);

  const confirmedVendors = useMemo(() => confirmedVendorIds.map(id => vendorsMap.get(id)).filter((v): v is Vendor => !!v), [confirmedVendorIds, vendorsMap]);
  const pendingVendors = useMemo(() => pendingVendorIds.map(id => vendorsMap.get(id)).filter((v): v is Vendor => !!v), [pendingVendorIds, vendorsMap]);
  const rejectedVendors = useMemo(() => rejectedVendorIds.map(id => vendorsMap.get(id)).filter((v): v is Vendor => !!v), [rejectedVendorIds, vendorsMap]);

  const isLoading = isUserLoading || areRequestsLoading || areVendorsLoading;

  if (isLoading && allVendorIds.length === 0 && !areRequestsLoading) {
     return (
      <div className="container py-12 md:py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
            <Skeleton className="h-12 w-2/3 mx-auto" />
            <Skeleton className="h-6 w-full mt-4 mx-auto" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-card rounded-lg shadow-md animate-pulse">
              <Skeleton className="w-full h-56 rounded-t-lg" />
              <div className="p-6 space-y-3">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container py-12 md:py-16 text-center">
        <h1 className="font-headline text-4xl font-bold">Please Login</h1>
        <p className="text-muted-foreground mt-4">
          Login to see your wedding team and requests.
        </p>
        <Button asChild className="mt-6">
          <Link href="/login?redirect=/my-team">Login</Link>
        </Button>
      </div>
    );
  }

  const renderVendorGrid = (vendorList: Vendor[], emptyState: React.ReactNode) => {
    if (vendorList.length === 0) {
      return emptyState;
    }
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {vendorList.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    );
  };
  
  const EmptyState = ({ icon: Icon, title, description, buttonText, buttonHref }: { icon: React.ElementType, title: string, description: string, buttonText: string, buttonHref: string }) => (
    <div className="text-center py-16 border-2 border-dashed rounded-lg flex flex-col items-center col-span-full">
      <Icon className="w-16 h-16 text-muted-foreground" />
      <h2 className="text-2xl font-semibold text-muted-foreground mt-4">{title}</h2>
      <p className="mt-2 text-muted-foreground">{description}</p>
      <Button asChild className="mt-6">
        <Link href={buttonHref}>{buttonText}</Link>
      </Button>
    </div>
  );

  return (
    <div className="container py-12 md:py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          My Wedding Team & Requests
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Track all your vendor requests and confirmed bookings in one place.
        </p>
      </div>
      
      <Tabs defaultValue="confirmed" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="confirmed">Confirmed ({confirmedVendors.length})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({pendingVendors.length})</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled ({rejectedVendors.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="confirmed">
            {renderVendorGrid(confirmedVendors, 
              <EmptyState 
                icon={HeartHandshake} 
                title="Your team is not yet assembled." 
                description="Once a vendor confirms your booking, they will appear here." 
                buttonText="Browse More Vendors"
                buttonHref="/vendors"
              />
            )}
        </TabsContent>
        <TabsContent value="pending">
             {renderVendorGrid(pendingVendors, 
              <EmptyState 
                icon={Hourglass} 
                title="No Pending Requests" 
                description="When you request to book a vendor, your request will appear here." 
                buttonText="Find Vendors"
                buttonHref="/vendors"
              />
            )}
        </TabsContent>
        <TabsContent value="cancelled">
             {renderVendorGrid(rejectedVendors, 
              <EmptyState 
                icon={XCircle} 
                title="No Cancelled Requests" 
                description="Any requests that are rejected by vendors will be shown here." 
                buttonText="Browse Vendors"
                buttonHref="/vendors"
              />
            )}
        </TabsContent>
        </Tabs>
    </div>
  );
}
