'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import Link from "next/link";

export default function VendorDeleteAccountPage() {
    return (
        <div className="container py-12 md:py-16">
            <div className="mb-8">
                <Button variant="outline" asChild>
                    <Link href="/vendors/dashboard">Back to Dashboard</Link>
                </Button>
            </div>
            <Card className="max-w-2xl mx-auto border-destructive">
                <CardHeader>
                    <CardTitle className="font-headline text-3xl text-destructive">Delete Vendor Account</CardTitle>
                    <CardDescription>
                        Please read the following information carefully before proceeding.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>This action is irreversible and will permanently delete your vendor profile, including all associated data such as your gallery, reviews, and profile information. Your user account will also be deleted.</p>
                    <p>If you are sure you want to proceed, click the button below. This feature is currently disabled to prevent accidental deletion during development.</p>
                     <AlertDialog>
                        <AlertDialogTrigger asChild>
                           <Button variant="destructive" disabled>I understand, delete my account and all data</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete your
                                account and remove your data from our servers.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction disabled>
                                Confirm Deletion
                            </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </CardContent>
            </Card>
        </div>
    )
}
