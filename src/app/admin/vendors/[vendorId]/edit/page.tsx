
'use client';

import { useParams } from 'next/navigation';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { Vendor } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function EditVendorPage() {
  const params = useParams();
  const vendorId = params.vendorId as string;
  const firestore = useFirestore();

  const vendorDocRef = useMemoFirebase(
    () => (firestore && vendorId ? doc(firestore, 'vendors', vendorId) : null),
    [firestore, vendorId]
  );

  const { data: vendorData, isLoading: isVendorLoading } = useDoc<Vendor>(vendorDocRef);

  if (isVendorLoading) {
    return (
      <div className="container py-12">
        <Skeleton className="h-8 w-1/4 mb-4" />
        <Skeleton className="h-4 w-1/2 mb-8" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!vendorData) {
    return (
      <div className="container py-16 text-center">
        <h1 className="font-headline text-3xl font-bold">Vendor Not Found</h1>
        <p className="mt-4 text-muted-foreground">The vendor you are trying to edit does not exist.</p>
        <Button asChild className="mt-6">
          <Link href="/admin/dashboard">Back to Dashboard</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12 md:py-16">
      <div className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Edit Vendor Profile</h1>
        <p className="text-muted-foreground mt-2">Editing for "{vendorData.businessName}"</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Edit Form</CardTitle>
          <CardDescription>
            The form to edit vendor details will be implemented here in the next step.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="p-8 text-center text-muted-foreground border-2 border-dashed rounded-lg">
            <p>Editing functionality is currently under construction.</p>
          </div>
        </CardContent>
      </Card>
       <div className="mt-8">
        <Button asChild variant="outline">
          <Link href="/admin/dashboard">Back to Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
