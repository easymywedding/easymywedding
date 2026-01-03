
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarCheck } from "lucide-react";
import Link from "next/link";

export default function VendorBookingsPage() {
    return (
        <div className="container py-12 md:py-16">
            <div className="mb-8">
                <Button variant="outline" asChild>
                    <Link href="/vendors/dashboard">Back to Dashboard</Link>
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">Booking Management</CardTitle>
                    <CardDescription>
                        This is where you will manage booking requests from customers.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-16 border-2 border-dashed rounded-lg">
                        <CalendarCheck className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h3 className="mt-4 text-lg font-semibold">Coming Soon!</h3>
                        <p className="mt-2 text-sm text-muted-foreground">The booking management system is currently being built.</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
