'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";
import Link from "next/link";

export default function VendorReviewsPage() {
    return (
        <div className="container py-12 md:py-16">
            <div className="mb-8">
                <Button variant="outline" asChild>
                    <Link href="/vendors/dashboard">Back to Dashboard</Link>
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">Customer Reviews</CardTitle>
                    <CardDescription>
                        This is where you will see reviews left by your customers.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-16 border-2 border-dashed rounded-lg">
                        <Star className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h3 className="mt-4 text-lg font-semibold">Coming Soon!</h3>
                        <p className="mt-2 text-sm text-muted-foreground">The customer review management system is under construction.</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
