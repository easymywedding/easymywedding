'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  CalendarCheck,
  FileText,
  Calendar as CalendarIcon,
  X,
  Check,
  MessageCircle,
} from 'lucide-react';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useState, useMemo, useEffect, useCallback } from 'react';
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, updateDoc, collection, query, where, getDoc, setDoc, runTransaction } from 'firebase/firestore';
import type { Vendor, VendorAvailability, AvailabilityStatus, BookingRequest, UserProfile, BudgetItem, BudgetCategory } from '@/lib/types';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useDebounce } from 'use-debounce';

export default function VendorBookingManagementPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const vendorDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'vendors', user.uid) : null),
    [user, firestore]
  );
  const { data: vendorData, isLoading: isVendorLoading } = useDoc<Vendor>(vendorDocRef);

  const bookingRequestsQuery = useMemoFirebase(() => {
      if (!user || !firestore) return null;
      return query(collection(firestore, 'bookingRequests'), where('vendorId', '==', user.uid));
  }, [user, firestore]);
  
  const { data: bookingRequests, isLoading: areBookingsLoading } = useCollection<BookingRequest>(bookingRequestsQuery);
  
  const pendingRequests = useMemo(() => bookingRequests?.filter(req => req.status === 'pending') || [], [bookingRequests]);
  const confirmedRequests = useMemo(() => bookingRequests?.filter(req => req.status === 'confirmed') || [], [bookingRequests]);
  
  const [localPrices, setLocalPrices] = useState<Record<string, number | string>>({});
  const [debouncedPrices] = useDebounce(localPrices, 1000);

  useEffect(() => {
    if (bookingRequests) {
        const initialPrices: Record<string, number | string> = {};
        bookingRequests.forEach(req => {
            initialPrices[req.id] = req.amount ?? '';
        });
        setLocalPrices(initialPrices);
    }
  }, [bookingRequests]);


  const handlePriceChange = (requestId: string, value: string) => {
    setLocalPrices(prev => ({...prev, [requestId]: value}));
  };

  const updatePriceInFirestore = useCallback(async (requestId: string, newAmountStr: number | string) => {
    if (!firestore) return;
    const newAmount = typeof newAmountStr === 'string' ? parseFloat(newAmountStr) : newAmountStr;
    if (isNaN(newAmount)) return;

    const requestDocRef = doc(firestore, 'bookingRequests', requestId);
    try {
      await updateDoc(requestDocRef, { amount: newAmount });
      toast({
        title: 'Price Updated',
        description: `The selling price for the booking has been updated.`,
      });
    } catch (error) {
      console.error('Error updating price:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not update the price.',
      });
    }
  }, [firestore, toast]);
  
  useEffect(() => {
    Object.keys(debouncedPrices).forEach(requestId => {
      const localPrice = debouncedPrices[requestId];
      const originalRequest = bookingRequests?.find(r => r.id === requestId);
       if (originalRequest && localPrice !== '' && originalRequest.amount !== Number(localPrice)) {
        updatePriceInFirestore(requestId, localPrice);
      }
    });
  }, [debouncedPrices, bookingRequests, updatePriceInFirestore]);


  const [availability, setAvailability] = useState<VendorAvailability[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);
  const [statusForSelectedDate, setStatusForSelectedDate] =
    useState<AvailabilityStatus>('available');

  useEffect(() => {
    if (vendorData?.availability) {
      setAvailability(vendorData.availability);
    }
  }, [vendorData]);
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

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
    const existingStatus = availability.find(
      (a) => new Date(a.date).toDateString() === date.toDateString()
    );
    setStatusForSelectedDate(existingStatus?.status || 'available');
    setIsStatusDialogOpen(true);
  };

  const handleStatusUpdate = async () => {
    if (!selectedDate || !vendorDocRef) return;

    const selectedDateString = selectedDate.toISOString();
    let updatedAvailability = [...availability];
    const existingIndex = updatedAvailability.findIndex(
      (a) => a.date.split('T')[0] === selectedDateString.split('T')[0]
    );

    if (statusForSelectedDate === 'available') {
      if (existingIndex !== -1) {
        updatedAvailability.splice(existingIndex, 1);
      }
    } else {
      if (existingIndex !== -1) {
        updatedAvailability[existingIndex] = {
          date: selectedDateString,
          status: statusForSelectedDate,
        };
      } else {
        updatedAvailability.push({
          date: selectedDateString,
          status: statusForSelectedDate,
        });
      }
    }

    try {
      await updateDoc(vendorDocRef, { availability: updatedAvailability });
      setAvailability(updatedAvailability);
      toast({
        title: 'Availability Updated!',
        description: `Date ${selectedDate.toLocaleDateString()} marked as ${statusForSelectedDate}.`,
      });
    } catch (error) {
      console.error('Error updating availability:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not update availability.',
      });
    } finally {
      setIsStatusDialogOpen(false);
    }
  };

  const handleRequestStatusChange = async (request: BookingRequest, newStatus: 'confirmed' | 'rejected') => {
    if (!firestore || !vendorData) return;

    const requestDocRef = doc(firestore, 'bookingRequests', request.id);
    const customerDocRef = doc(firestore, 'users', request.customerId);
    
    // Explicitly convert the price to a number for the transaction
    const priceString = String(localPrices[request.id] ?? request.amount ?? '0');
    const agreedAmount = parseFloat(priceString);

    try {
        await runTransaction(firestore, async (transaction) => {
            transaction.update(requestDocRef, { status: newStatus, amount: agreedAmount });
            
            if (newStatus === 'confirmed' && typeof agreedAmount === 'number' && agreedAmount > 0) {
                const customerDoc = await transaction.get(customerDocRef);
                if (!customerDoc.exists()) {
                    throw "Customer document does not exist!";
                }

                const customerData = customerDoc.data() as UserProfile;
                const newBudgetData = JSON.parse(JSON.stringify(customerData.budget || { totalBudget: 0, categories: [] }));

                const categoryIndex = newBudgetData.categories.findIndex((c: BudgetCategory) => c.name === vendorData.category);
                
                const budgetItem: BudgetItem = {
                    id: `vendor_${vendorData.id}`,
                    name: vendorData.businessName,
                    cost: agreedAmount,
                };

                if (categoryIndex > -1) {
                    const items = newBudgetData.categories[categoryIndex].items || [];
                    const existingItemIndex = items.findIndex((item: BudgetItem) => item.id === budgetItem.id);
                    if (existingItemIndex > -1) {
                        items[existingItemIndex] = budgetItem;
                    } else {
                        items.push(budgetItem);
                    }
                    newBudgetData.categories[categoryIndex].items = items;
                } else {
                    newBudgetData.categories.push({
                        id: `cat_${vendorData.category.toLowerCase().replace(/\s/g, '-')}_${Date.now()}`,
                        name: vendorData.category,
                        items: [budgetItem]
                    });
                }
                
                transaction.set(customerDocRef, { budget: newBudgetData }, { merge: true });
            }
        });
        
        toast({
            title: `Request ${newStatus}!`,
            description: `The booking request has been successfully ${newStatus}.`
        });
    } catch (error) {
        console.error("Error in booking confirmation transaction: ", error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not update booking status or customer budget.' });
    }
  };


  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'pending': return 'secondary';
      case 'confirmed': return 'default';
      case 'rejected': return 'destructive';
      default: return 'outline';
    }
  }


  return (
    <div className="container py-12 md:py-16">
      <div className="mb-8">
        <Button variant="outline" asChild>
          <Link href="/vendors/dashboard">Back to Dashboard</Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">
            Booking Management
          </CardTitle>
          <CardDescription>
            Manage customer inquiries, confirmed bookings, and your availability
            calendar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="inquiries" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="inquiries">Inquiries & Bookings</TabsTrigger>
              <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
              <TabsTrigger value="calendar">Your Calendar</TabsTrigger>
            </TabsList>
            <TabsContent value="inquiries">
              <Card>
                <CardHeader>
                  <CardTitle>Pending Booking Requests</CardTitle>
                  <CardDescription>
                    Respond to new booking requests from customers.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Customer Name</TableHead>
                          <TableHead>Phone Number</TableHead>
                          <TableHead>Event Date</TableHead>
                          <TableHead>Plan</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {areBookingsLoading ? (
                            <TableRow><TableCell colSpan={7} className="h-24 text-center">Loading requests...</TableCell></TableRow>
                        ) : pendingRequests.length > 0 ? (
                          pendingRequests.map((request) => (
                            <TableRow key={request.id}>
                              <TableCell className="font-medium">
                                {request.customerName}
                              </TableCell>
                              <TableCell>
                                {request.customerPhone}
                              </TableCell>
                              <TableCell>
                                {new Date(request.eventDate).toLocaleDateString()}
                              </TableCell>
                              <TableCell>{request.selectedPlan}</TableCell>
                               <TableCell>
                                <Input
                                    type="text"
                                    value={localPrices[request.id] ?? ''}
                                    onChange={(e) => handlePriceChange(request.id, e.target.value)}
                                    className="h-8 w-28"
                                    placeholder="Set price"
                                />
                               </TableCell>
                              <TableCell>
                                <Badge variant={getStatusBadgeVariant(request.status)}>{request.status}</Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                {request.status === 'pending' && (
                                    <div className='flex gap-2 justify-end'>
                                        <Button variant="outline" size="sm" onClick={() => handleRequestStatusChange(request, 'rejected')}><X className='mr-1 h-4 w-4' />Reject</Button>
                                        <Button size="sm" onClick={() => handleRequestStatusChange(request, 'confirmed')}><Check className='mr-1 h-4 w-4' />Confirm</Button>
                                    </div>
                                )}
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={7} className="h-24 text-center">
                              No new booking requests yet.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="confirmed">
              <Card>
                <CardHeader>
                  <CardTitle>Confirmed Bookings</CardTitle>
                  <CardDescription>
                    Your schedule of confirmed client bookings.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                   <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Customer Name</TableHead>
                          <TableHead>Phone Number</TableHead>
                          <TableHead>Event Date</TableHead>
                          <TableHead>Event Plan</TableHead>
                          <TableHead>Selling Price</TableHead>
                          <TableHead>Connect</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {areBookingsLoading ? (
                            <TableRow><TableCell colSpan={6} className="h-24 text-center">Loading confirmed bookings...</TableCell></TableRow>
                        ) : confirmedRequests.length > 0 ? (
                          confirmedRequests.map((request) => (
                            <TableRow key={request.id}>
                              <TableCell className="font-medium">
                                {request.customerName}
                              </TableCell>
                               <TableCell>
                                {request.customerPhone}
                              </TableCell>
                              <TableCell>
                                {new Date(request.eventDate).toLocaleDateString()}
                              </TableCell>
                              <TableCell>{request.selectedPlan}</TableCell>
                              <TableCell>
                                <Input
                                    type="text"
                                    value={localPrices[request.id] ?? ''}
                                    onChange={(e) => handlePriceChange(request.id, e.target.value)}
                                    className="h-8 w-28"
                                    placeholder="Enter price"
                                />
                              </TableCell>
                              <TableCell>
                                <Button asChild variant="outline" size="sm">
                                  <a href={`https://wa.me/${request.customerPhone}`} target="_blank" rel="noopener noreferrer">
                                    <MessageCircle className="mr-2 h-4 w-4" />
                                    Connect
                                  </a>
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center">
                              No confirmed bookings yet.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="calendar">
              <Card>
                <CardHeader>
                  <CardTitle>Your Availability Calendar</CardTitle>
                  <CardDescription>
                    Click on a date to manually set its status. This will be
                    visible to customers.
                  </CardDescription>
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
                    <h4 className="font-semibold border-b pb-2 mb-2">
                      Legend
                    </h4>
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-background border"></span>
                      <span>Available</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className="w-4 h-4 rounded-full"
                        style={{
                          backgroundColor: modifierStyles.limited.backgroundColor,
                        }}
                      ></span>
                      <span>Limited</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className="w-4 h-4 rounded-full"
                        style={{
                          backgroundColor: modifierStyles.booked.backgroundColor,
                        }}
                      ></span>
                      <span>Booked</span>
                    </div>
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
            <DialogTitle>
              Update Status for {selectedDate?.toLocaleDateString()}
            </DialogTitle>
            <DialogDescription>
              Set your availability for this date. Customers will see this on
              your profile.
            </DialogDescription>
          </DialogHeader>
          <RadioGroup
            value={statusForSelectedDate}
            onValueChange={(value: AvailabilityStatus) =>
              setStatusForSelectedDate(value)
            }
            className="py-4 space-y-2"
          >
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
            <Button
              variant="outline"
              onClick={() => setIsStatusDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleStatusUpdate}>Save Status</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
