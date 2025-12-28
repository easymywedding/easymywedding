
import type { Vendor } from '@/lib/types';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  MapPin,
  Star,
  CheckCircle,
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { VendorCard } from '@/components/vendor-card';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import { VendorPageClient } from '@/components/vendors/vendor-page-client';

// Helper function to get Firestore instance on the server
function getDb() {
    const { firestore } = initializeFirebase();
    return firestore;
}

// Fetch a single vendor from Firestore on the server
async function getVendor(categorySlug: string, slug: string): Promise<Vendor | null> {
    const db = getDb();
    const vendorsRef = collection(db, 'vendors');
    const q = query(
        vendorsRef,
        where('slug', '==', slug),
        where('categorySlug', '==', categorySlug),
        where('status', '==', 'Approved'),
        limit(1)
    );

    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
        return null;
    }
    const doc = querySnapshot.docs[0];
    return { id: doc.id, ...doc.data() } as Vendor;
}

// Fetch similar vendors from Firestore on the server
async function getSimilarVendors(vendor: Vendor): Promise<Vendor[]> {
    const db = getDb();
    const vendorsRef = collection(db, 'vendors');
    const q = query(
        vendorsRef,
        where('categorySlug', '==', vendor.categorySlug),
        where('status', '==', 'Approved'),
        where('id', '!=', vendor.id),
        limit(6)
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Vendor));
}

// The main page component is now an async Server Component
export default async function VendorDetailPage({ params }: { params: { category: string, slug: string } }) {
  const { category: categorySlug, slug } = params;

  // Fetch data on the server
  const vendor = await getVendor(categorySlug, slug);
  
  // If no vendor is found, immediately show the 404 page
  if (!vendor) {
    notFound();
  }

  const similarVendors = await getSimilarVendors(vendor);

  return (
    <>
      <div className="container py-12 md:py-16">
        {/* Header section with basic vendor info */}
        <header className="mb-8">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
            {vendor.businessName}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-accent" fill="hsl(var(--accent))" />
              <span className="font-semibold">{vendor.rating || 0}</span>
              <span className="text-sm">({vendor.reviewsData?.length || vendor.reviews || 0} reviews)</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{vendor.city}</span>
            </div>
            {vendor.experience && <div className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4" />
              <span>{vendor.experience} Experience</span>
            </div>}
          </div>
        </header>

        {/* The VendorPageClient component handles all client-side interactivity */}
        <VendorPageClient vendor={vendor} similarVendors={similarVendors} />

        <Separator className="my-12" />

        {/* Similar Vendors Section - remains on the server */}
        {similarVendors && similarVendors.length > 0 && (
            <section>
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">
                    Similar Vendors
                    </h2>
                    <p className="mt-4 text-muted-foreground text-lg">
                    Explore other professionals in the {vendor.service?.toLowerCase()} category.
                    </p>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                    {similarVendors.map((similarVendor) => (
                        <VendorCard key={similarVendor.id} vendor={similarVendor} />
                    ))}
                </div>
            </section>
        )}

      </div>
    </>
  );
}
