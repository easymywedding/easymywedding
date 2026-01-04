
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarCheck, FileText, Calendar as CalendarIcon, X } from "lucide-react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useState, useMemo, useEffect } from "react";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc, updateDoc } from 'firebase/firestore';
import type { Vendor, VendorAvailability, AvailabilityStatus } from "@/lib/types";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

// Mock data, to be replaced with Firestore data for inquiries
const mockInquiries = [
    { id: 'inq1', customer: 'Riya Sharma', date: '2024-07-28', service: 'Photography', status: 'New' },
    { id: 'inq2', customer: 'Arun Kumar', date: '2024-07-27', service: 'Photography', status: 'Contacted' },
];

export default function VendorBookingManagementPage() {
    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();
    
    const vendorDocRef = useMemoFirebase(() => user ? doc(firestore, 'vendors', user.uid) : null, [user, firestore]);
    const { data: vendorData, isLoading } = useDoc<Vendor>(vendorDocRef);

    const [availability, setAvailability] = useState<VendorAvailability[]>([]);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>();
    const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);
    const [statusForSelectedDate, setStatusForSelectedDate] = useState<AvailabilityStatus>('available');

    useEffect(() => {
        if (vendorData?.availability) {
            setAvailability(vendorData.availability);
        }
    }, [vendorData]);

    const availabilityModifiers = useMemo(() => {
        return availability.reduce((acc, avail) => {
            if (!acc[avail.status]) acc[avail.status] = [];
            acc[avail.status].push(new Date(avail.date));
            return acc;
        }, {} as Record<string, Date[]>);
    }, [availability]);
    
    const modifierStyles = {
        booked: { color: 'white', backgroundColor: '#dc2626' },
        limited: { color: 'black', backgroundColor: '#f59e0b' },
    };

    const handleDateSelect = (date: Date | undefined) => {
        if (!date) return;
        setSelectedDate(date);
        const existingStatus = availability.find(a => new Date(a.date).toDateString() === date.toDateString());
        setStatusForSelectedDate(existingStatus?.status || 'available');
        setIsStatusDialogOpen(true);
    };

    const handleStatusUpdate = async () => {
        if (!selectedDate || !vendorDocRef) return;
    
        const selectedDateString = selectedDate.toISOString();
        let updatedAvailability = [...availability];
        const existingIndex = updatedAvailability.findIndex(a => a.date.split('T')[0] === selectedDateString.split('T')[0]);
    
        if (statusForSelectedDate === 'available') {
            // If setting to available, remove the entry if it exists
            if (existingIndex !== -1) {
                updatedAvailability.splice(existingIndex, 1);
            }
        } else {
            // If setting to limited or booked
            if (existingIndex !== -1) {
                // Update existing entry
                updatedAvailability[existingIndex] = { date: selectedDateString, status: statusForSelectedDate };
            } else {
                // Add new entry
                updatedAvailability.push({ date: selectedDateString, status: statusForSelectedDate });
            }
        }
    
        try {
            await updateDoc(vendorDocRef, { availability: updatedAvailability });
            setAvailability(updatedAvailability);
            toast({ title: "Availability Updated!", description: `Date ${selectedDate.toLocaleDateString()} marked as ${statusForSelectedDate}.`});
        } catch (error) {
            console.error("Error updating availability:", error);
            toast({ variant: "destructive", title: "Error", description: "Could not update availability." });
        } finally {
            setIsStatusDialogOpen(false);
        }
    };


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
                        Manage customer inquiries, confirmed bookings, and your availability calendar.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                   <Tabs defaultValue="inquiries" className="w-full">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
                            <TabsTrigger value="bookings">Bookings</TabsTrigger>
                            <TabsTrigger value="calendar">Your Calendar</TabsTrigger>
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
                        <TabsContent value="calendar">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Your Availability Calendar</CardTitle>
                                    <CardDescription>Click on a date to manually set its status. This will be visible to customers.</CardDescription>
                                </CardHeader>
                                <CardContent className="flex flex-col md:flex-row gap-8 items-start justify-center">
                                    <Calendar
                                        mode="single"
                                        selected={selectedDate}
                                        onSelect={handleDateSelect}
                                        modifiers={availabilityModifiers}
                                        modifiersStyles={modifierStyles}
                                        className="rounded-md border"
                                    />
                                    <div className="p-4 border rounded-lg space-y-2 text-sm w-full md:w-auto">
                                        <h4 className="font-semibold border-b pb-2 mb-2">Legend</h4>
                                        <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-background border"></span><span>Available</span></div>
                                        <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full" style={{ backgroundColor: modifierStyles.limited.backgroundColor }}></span><span>Limited</span></div>
                                        <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full" style={{ backgroundColor: modifierStyles.booked.backgroundColor }}></span><span>Booked</span></div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>

            <Dialog open={isStatusDialogOpen} onOpenChange={setIsStatusDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Update Status for {selectedDate?.toLocaleDateString()}</DialogTitle>
                        <DialogDescription>
                            Set your availability for this date. Customers will see this on your profile.
                        </DialogDescription>
                    </DialogHeader>
                    <RadioGroup value={statusForSelectedDate} onValueChange={(value: AvailabilityStatus) => setStatusForSelectedDate(value)} className="py-4 space-y-2">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="available" id="available" />
                            <Label htmlFor="available">Available</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="limited" id="limited" />
                            <Label htmlFor="limited">Limited</Label>
                        </div>
                         <div className="flex items-center space-x-2">
                            <RadioGroupItem value="booked" id="booked" />
                            <Label htmlFor="booked">Booked</Label>
                        </div>
                    </RadioGroup>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsStatusDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleStatusUpdate}>Save Status</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

        </div>
    )
}
