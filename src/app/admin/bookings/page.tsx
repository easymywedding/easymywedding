
'use client';
import { useState, useMemo } from 'react';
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
import { MoreHorizontal, CheckCircle, Clock, XCircle, FileText, X } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Booking } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { startOfDay, startOfWeek, startOfMonth, startOfYear, endOfDay, endOfWeek, endOfMonth, endOfYear, subDays } from 'date-fns';

const mockBookings: Booking[] = [
  {
    bookingId: 'book_123',
    vendorId: 'vendor-photographers-1',
    vendorName: 'Pixel Perfect Snaps',
    customerId: 'cust4',
    customerName: 'Sameer Kumar',
    customerPhone: '9876543210',
    serviceBooked: 'Premium Photography Package',
    amount: 125000,
    status: 'Confirmed',
    bookingDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
  },
  {
    bookingId: 'book_124',
    vendorId: 'vendor-caterers-1',
    vendorName: 'Taste of Tradition',
    customerId: 'cust1',
    customerName: 'Anjali Sharma',
    customerPhone: '9876543211',
    serviceBooked: 'Classic Sadhya',
    amount: 285000,
    status: 'Completed',
    bookingDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000),
  },
  {
    bookingId: 'book_125',
    vendorId: 'vendor-planners-1',
    vendorName: 'EventMakers Kochi',
    customerId: 'cust2',
    customerName: 'Rohan Verma',
    customerPhone: '9876543212',
    serviceBooked: 'Day-of Coordination',
    amount: 150000,
    status: 'Pending',
    bookingDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
    {
    bookingId: 'book_126',
    vendorId: 'vendor-makeup-1',
    vendorName: 'Glamour by Geetha',
    customerId: 'cust3',
    customerName: 'Priya Nair',
    customerPhone: '9876543213',
    serviceBooked: 'Complete Bridal Package',
    amount: 60000,
    status: 'Cancelled',
    bookingDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 22 * 24 * 60 * 60 * 1000),
  },
  {
    bookingId: 'book_127',
    vendorId: 'vendor-photographers-2',
    vendorName: 'Lens Queen',
    customerId: 'cust5',
    customerName: 'Aarav Singh',
    customerPhone: '9876543214',
    serviceBooked: 'Artistic Candid',
    amount: 90000,
    status: 'Confirmed',
    bookingDate: new Date(), // Today
    createdAt: new Date(),
  },
   {
    bookingId: 'book_128',
    vendorId: 'vendor-venues-1',
    vendorName: 'Backwater Ripples',
    customerId: 'cust6',
    customerName: 'Sneha Patel',
    customerPhone: '9876543215',
    serviceBooked: 'Lakeside Lawn',
    amount: 400000,
    status: 'Completed',
    bookingDate: subDays(new Date(), 90), // 3 months ago
    createdAt: subDays(new Date(), 100),
  },
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const { toast } = useToast();
  const [filters, setFilters] = useState({
      vendor: '',
      status: '',
      dateRange: '',
  });

  const uniqueVendors = useMemo(() => {
    const vendorNames = new Set(mockBookings.map(b => b.vendorName).filter(Boolean));
    return Array.from(vendorNames) as string[];
  }, []);

  const filteredBookings = useMemo(() => {
    const now = new Date();
    let startDate: Date | null = null;
    let endDate: Date | null = null;

    switch (filters.dateRange) {
        case 'daily':
            startDate = startOfDay(now);
            endDate = endOfDay(now);
            break;
        case 'weekly':
            startDate = startOfWeek(now);
            endDate = endOfWeek(now);
            break;
        case 'monthly':
            startDate = startOfMonth(now);
            endDate = endOfMonth(now);
            break;
        case 'yearly':
            startDate = startOfYear(now);
            endDate = endOfYear(now);
            break;
    }

    return bookings.filter(booking => {
        const vendorMatch = filters.vendor ? booking.vendorName === filters.vendor : true;
        const statusMatch = filters.status ? booking.status === filters.status : true;
        
        let dateMatch = true;
        if (startDate && endDate) {
            const bookingDate = new Date(booking.bookingDate);
            dateMatch = bookingDate >= startDate && bookingDate <= endDate;
        }

        return vendorMatch && statusMatch && dateMatch;
    });
  }, [bookings, filters]);

  const handleFilterChange = (field: keyof typeof filters, value: string) => {
    const effectiveValue = value === 'all' ? '' : value;
    setFilters(prev => ({ ...prev, [field]: effectiveValue }));
  };
  
  const isFiltered = Object.values(filters).some(Boolean);

  const clearFilters = () => {
      setFilters({ vendor: '', status: '', dateRange: '' });
  };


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
            <div className="flex flex-wrap items-center gap-2 pt-4">
                <Select value={filters.vendor || 'all'} onValueChange={(value) => handleFilterChange('vendor', value)}>
                    <SelectTrigger className="h-8 w-full sm:w-auto min-w-[150px]">
                        <SelectValue placeholder="Filter by Vendor" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Vendors</SelectItem>
                        {uniqueVendors.map(vendor => (
                            <SelectItem key={vendor} value={vendor}>{vendor}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                 <Select value={filters.status || 'all'} onValueChange={(value) => handleFilterChange('status', value)}>
                    <SelectTrigger className="h-8 w-full sm:w-[120px]">
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Confirmed">Confirmed</SelectItem>
                        <SelectItem value="Completed">Completed</SelectItem>
                        <SelectItem value="Cancelled">Cancelled</SelectItem>
                    </SelectContent>
                </Select>
                 <Select value={filters.dateRange || 'all'} onValueChange={(value) => handleFilterChange('dateRange', value)}>
                    <SelectTrigger className="h-8 w-full sm:w-[150px]">
                        <SelectValue placeholder="Booking Date" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Time</SelectItem>
                        <SelectItem value="daily">Today</SelectItem>
                        <SelectItem value="weekly">This Week</SelectItem>
                        <SelectItem value="monthly">This Month</SelectItem>
                        <SelectItem value="yearly">This Year</SelectItem>
                    </SelectContent>
                </Select>
                 {isFiltered && (
                    <Button variant="ghost" onClick={clearFilters} className="h-8 px-2 lg:px-3">
                        Reset
                        <X className="ml-2 h-4 w-4" />
                    </Button>
                )}
            </div>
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
                  {filteredBookings.length > 0 ? filteredBookings.map((booking) => (
                    <TableRow key={booking.bookingId}>
                      <TableCell className="font-mono text-xs">{booking.bookingId}</TableCell>
                      <TableCell>
                          <div className="font-medium">{booking.customerName}</div>
                          <div className="text-xs text-muted-foreground">{booking.customerPhone}</div>
                      </TableCell>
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
                  )) : (
                    <TableRow>
                        <TableCell colSpan={7} className="h-24 text-center">
                            No bookings found for the selected filters.
                        </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
