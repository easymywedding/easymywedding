
'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BarChart } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="container py-12 md:py-16 text-center">
        <BarChart className="mx-auto h-16 w-16 text-muted-foreground" />
      <h1 className="mt-4 font-headline text-4xl md:text-5xl font-bold">
        Analytics Removed
      </h1>
      <p className="mt-4 text-muted-foreground text-lg">
        This feature has been temporarily removed.
      </p>
       <Button asChild className="mt-6">
        <Link href="/admin/dashboard">Back to Dashboard</Link>
      </Button>
    </div>
  );
}
