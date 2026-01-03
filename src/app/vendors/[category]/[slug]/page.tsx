
import type { Vendor } from '@/lib/types';
import { notFound } from 'next/navigation';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { firestore } from '@/firebase/server-init';
import { VendorPageClient } from '@/components/vendors/vendor-page-client';

async function getVendor(slug: string, category: string): Promise<Vendor | null> {
  if (!slug) return null;

  // Since slug is unique, we don't strictly need the category for the query,
  // but it can be an extra layer of validation if desired.
  // For now, we rely on the slug's uniqueness.
  const vendorQuery = query(
    collection(firestore, "vendors"),
    where("slug", "==", slug),
    where("status", "==", "Approved"),
    limit(1)
  );

  try {
    const querySnapshot = await getDocs(vendorQuery);
    if (querySnapshot.empty) {
      console.log(`No vendor found for slug: ${slug}`);
      return null;
    }
    const vendorDoc = querySnapshot.docs[0];
    const vendorData = vendorDoc.data() as Omit<Vendor, 'id'>;
    
    // Manually construct the final object with ID
    return { id: vendorDoc.id, ...vendorData };
  } catch (error) {
    console.error("Error fetching vendor:", error);
    return null;
  }
}

async function getSimilarVendors(vendor: Vendor): Promise<Vendor[]> {
    if (!vendor) return [];
    
    const similarVendorsQuery = query(
        collection(firestore, 'vendors'),
        where('categorySlug', '==', vendor.categorySlug),
        where('status', '==', 'Approved'),
        where('id', '!=', vendor.id),
        limit(6)
    );

    try {
        const querySnapshot = await getDocs(similarVendorsQuery);
        if (querySnapshot.empty) {
            return [];
        }
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Vendor));
    } catch (error) {
        console.error("Error fetching similar vendors:", error);
        return [];
    }
}


export default async function VendorDetailPage({ params }: { params: { slug: string; category: string } }) {
  const vendor = await getVendor(params.slug, params.category);
  
  if (!vendor) {
    notFound();
  }
  
  const similarVendors = await getSimilarVendors(vendor);

  return <VendorPageClient vendor={vendor} similarVendors={similarVendors} />;
}
