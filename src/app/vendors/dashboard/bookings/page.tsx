

'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarCheck, FileText } from "lucide-react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

// Mock data, to be replaced with Firestore data
const mockInquiries = [
    { id: 'inq1', customer: 'Riya Sharma', date: '2024-07-28', service: 'Photography', status: 'New' },
    { id: 'inq2', customer: 'Arun Kumar', date: '2024-07-27', service: 'Photography', status: 'Contacted' },
];

export default function VendorBookingManagementPage() {
    return (
        <div className="container py-12 md:py-16">
            <div className="mb-8">
                <Button variant="outline" asChild>
                    <Link href="/vendors/dashboard">Back to Dashboard</Link>
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">Booking & Inquiry Management</CardTitle>
                    <CardDescription>
                        Manage your customer inquiries and confirmed bookings.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                   <Tabs defaultValue="inquiries" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
                            <TabsTrigger value="bookings">Bookings</TabsTrigger>
                        </TabsList>
                        <TabsContent value="inquiries">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Customer Inquiries</CardTitle>
                                    <CardDescription>Potential customers who have shown interest in your services.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                     <div className="rounded-md border">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Customer</TableHead>
                                                    <TableHead>Date</TableHead>
                                                    <TableHead>Service</TableHead>
                                                    <TableHead>Status</TableHead>
                                                    <TableHead className="text-right">Actions</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                            {mockInquiries.length > 0 ? mockInquiries.map((inquiry) => (
                                                <TableRow key={inquiry.id}>
                                                    <TableCell className="font-medium">{inquiry.customer}</TableCell>
                                                    <TableCell>{inquiry.date}</TableCell>
                                                    <TableCell>{inquiry.service}</TableCell>
                                                    <TableCell>{inquiry.status}</TableCell>
                                                    <TableCell className="text-right">
                                                        <Button variant="outline" size="sm">View</Button>
                                                    </TableCell>
                                                </TableRow>
                                            )) : (
                                                <TableRow>
                                                    <TableCell colSpan={5} className="h-24 text-center">
                                                        No new inquiries yet.
                                                    </TableCell>
                                                </TableRow>
                                            )}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                        <TabsContent value="bookings">
                             <Card>
                                <CardHeader>
                                    <CardTitle>Confirmed Bookings</CardTitle>
                                    <CardDescription>Your schedule of confirmed client bookings.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-center py-16 border-2 border-dashed rounded-lg">
                                        <CalendarCheck className="mx-auto h-12 w-12 text-muted-foreground" />
                                        <h3 className="mt-4 text-lg font-semibold">No Bookings Yet</h3>
                                        <p className="mt-2 text-sm text-muted-foreground">Confirmed bookings will appear here.</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    )
}
