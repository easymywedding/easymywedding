import { vendors } from '@/lib/data';
import { VendorCard } from '@/components/vendor-card';

export default function VendorsPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          Find Your Perfect Vendor
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Browse our curated list of top-tier wedding professionals in Kerala.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {vendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    </div>
  );
}
