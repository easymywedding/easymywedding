
'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, CalendarCheck2, CheckCircle, Clock, XCircle, FileText } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Booking } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const mockBookings: Booking[] = [
  {
    bookingId: 'book_123',
    vendorId: 'vendor1',
    vendorName: 'Pixel Perfect Snaps',
    customerId: 'cust4',
    customerName: 'Sameer Kumar',
    serviceBooked: 'Premium Photography Package',
    amount: 125000,
    status: 'Confirmed',
    bookingDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
  },
  {
    bookingId: 'book_124',
    vendorId: 'vendor2',
    vendorName: 'Taste of Tradition',
    customerId: 'cust1',
    customerName: 'Anjali Sharma',
    serviceBooked: 'Classic Sadhya',
    amount: 285000,
    status: 'Completed',
    bookingDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000),
  },
  {
    bookingId: 'book_125',
    vendorId: 'vendor4',
    vendorName: 'EventMakers Kochi',
    customerId: 'cust2',
    customerName: 'Rohan Verma',
    serviceBooked: 'Day-of Coordination',
    amount: 150000,
    status: 'Pending',
    bookingDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
    {
    bookingId: 'book_126',
    vendorId: 'vendor3',
    vendorName: 'Glamour by Geetha',
    customerId: 'cust3',
    customerName: 'Priya Nair',
    serviceBooked: 'Complete Bridal Package',
    amount: 60000,
    status: 'Cancelled',
    bookingDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 22 * 24 * 60 * 60 * 1000),
  },
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const { toast } = useToast();

  const handleStatusChange = (bookingId: string, status: Booking['status']) => {
    setBookings(bookings.map(booking => (booking.bookingId === bookingId ? { ...booking, status } : booking)));
    toast({
      title: 'Booking Status Updated',
      description: `The booking has been marked as "${status}".`,
    });
  };
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusVariant = (status: Booking['status']) => {
    switch (status) {
      case 'Confirmed': return 'default';
      case 'Completed': return 'secondary';
      case 'Pending': return 'outline';
      case 'Cancelled': return 'destructive';
      default: return 'outline';
    }
  };
  
    const getStatusIcon = (status: Booking['status']) => {
    switch (status) {
      case 'Pending': return <Clock className="h-4 w-4" />;
      case 'Confirmed': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'Completed': return <CheckCircle className="h-4 w-4" />;
      case 'Cancelled': return <XCircle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-muted/40">
      <main className="flex-1 p-4 sm:px-6 sm:py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-headline text-4xl md:text-5xl font-bold">
              Booking Management
            </h1>
            <p className="text-muted-foreground mt-2">View and manage all vendor bookings.</p>
            <div className="mt-4">
              <Button variant="outline" asChild>
                <Link href="/admin/dashboard">Back to Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>All Bookings</CardTitle>
            <CardDescription>A list of all bookings made on the platform.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Booking ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Booking Date</TableHead>
                    <TableHead>
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookings.map((booking) => (
                    <TableRow key={booking.bookingId}>
                      <TableCell className="font-mono text-xs">{booking.bookingId}</TableCell>
                      <TableCell className="font-medium">{booking.customerName}</TableCell>
                      <TableCell>{booking.vendorName}</TableCell>
                      <TableCell>{formatCurrency(booking.amount)}</TableCell>
                       <TableCell>
                         <Badge variant={getStatusVariant(booking.status)} className="gap-1">
                          {getStatusIcon(booking.status)}
                          {booking.status}
                        </Badge>
                      </TableCell>
                       <TableCell>{new Date(booking.bookingDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Toggle menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onSelect={() => handleStatusChange(booking.bookingId, 'Pending')}>Pending</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => handleStatusChange(booking.bookingId, 'Confirmed')}>Confirmed</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => handleStatusChange(booking.bookingId, 'Completed')}>Completed</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => handleStatusChange(booking.bookingId, 'Cancelled')}>Cancelled</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

    