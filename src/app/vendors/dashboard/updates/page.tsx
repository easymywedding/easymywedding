
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Megaphone } from "lucide-react";
import Link from "next/link";

export default function VendorUpdatesPage() {
    return (
        <div className="container py-12 md:py-16">
            <div className="mb-8">
                <Button variant="outline" asChild>
                    <Link href="/vendors/dashboard">Back to Dashboard</Link>
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">Manage Updates</CardTitle>
                    <CardDescription>
                        This is where you will post updates, offers, and announcements for your customers.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-16 border-2 border-dashed rounded-lg">
                        <Megaphone className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h3 className="mt-4 text-lg font-semibold">Coming Soon!</h3>
                        <p className="mt-2 text-sm text-muted-foreground">The updates management system is currently under development.</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

    