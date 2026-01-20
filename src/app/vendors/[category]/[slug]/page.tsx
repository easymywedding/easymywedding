
'use server';
import type { Vendor } from '@/lib/types';
import { notFound } from 'next/navigation';
import { collection, query, where, getDocs, limit, doc, getDoc } from 'firebase/firestore';
import { firestore } from '@/firebase/server-init';
import { VendorPageClient } from '@/components/vendors/vendor-page-client';

async function getVendor(slugOrId: string): Promise<Vendor | null> {
  if (!slugOrId) return null;

  // 1. Try to fetch by slug
  const vendorQuery = query(
    collection(firestore, "vendors"),
    where("slug", "==", slugOrId),
    where("status", "==", "Approved"),
    limit(1)
  );

  try {
    const querySnapshot = await getDocs(vendorQuery);
    if (!querySnapshot.empty) {
      const vendorDoc = querySnapshot.docs[0];
      const vendorData = vendorDoc.data() as Omit<Vendor, 'id'>;
      return { id: vendorDoc.id, ...vendorData };
    }
  } catch (error) {
    console.error("Error fetching vendor by slug:", error);
    // Don't return, proceed to check by ID
  }

  // 2. If not found by slug, try to fetch by ID
  try {
    const vendorDocRef = doc(firestore, "vendors", slugOrId);
    const docSnap = await getDoc(vendorDocRef);

    if (docSnap.exists() && docSnap.data().status === 'Approved') {
      const vendorData = docSnap.data() as Omit<Vendor, 'id'>;
      return { id: docSnap.id, ...vendorData };
    }
  } catch(e) {
      // This can happen if slugOrId is not a valid document path string.
      console.log(`Could not fetch by ID, probably not a valid ID: ${slugOrId}`);
  }

  console.log(`No approved vendor found for slug or ID: ${slugOrId}`);
  return null;
}

async function getSimilarVendors(vendor: Vendor): Promise<Vendor[]> {
    if (!vendor || !vendor.categorySlug) return [];
    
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
  const vendor = await getVendor(params.slug);
  
  if (!vendor) {
    notFound();
  }
  
  const similarVendors = await getSimilarVendors(vendor);

  return <VendorPageClient vendor={vendor} similarVendors={similarVendors} />;
}
