
'use client';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, addDoc, serverTimestamp } from 'firebase/firestore';
import { startOfDay, startOfWeek, startOfMonth, startOfYear, endOfDay, endOfWeek, endOfMonth, endOfYear, subDays } from 'date-fns';
import type { BookingRequest, VendorExpense } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { BarChart2, Plus, Wallet, ShoppingCart, TrendingUp } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Badge } from '@/components/ui/badge';


const addExpenseSchema = z.object({
  itemName: z.string().min(2, { message: 'Item name is required.' }),
  category: z.enum(['Marketing', 'Travel', 'Equipment', 'Office Supplies', 'Salaries', 'Utilities', 'Other']),
  amount: z.coerce.number().min(1, { message: 'Amount must be greater than 0.' }),
  date: z.string().min(1, { message: 'Date is required.' }),
});

type AddExpenseFormValues = z.infer<typeof addExpenseSchema>;


export default function VendorAccountingPage() {
    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();
    const [timeFilter, setTimeFilter] = useState('monthly');
    const [isFormOpen, setIsFormOpen] = useState(false);

    const form = useForm<AddExpenseFormValues>({
        resolver: zodResolver(addExpenseSchema),
        defaultValues: {
            itemName: '',
            category: 'Other',
            date: new Date().toISOString().split('T')[0],
        }
    });

    const bookingsQuery = useMemoFirebase(() => (
        user ? query(collection(firestore, 'bookingRequests'), where('vendorId', '==', user.uid), where('status', '==', 'confirmed')) : null
    ), [user, firestore]);

    const expensesQuery = useMemoFirebase(() => (
        user ? collection(firestore, 'vendors', user.uid, 'expenses') : null
    ), [user, firestore]);

    const { data: bookings } = useCollection<BookingRequest>(bookingsQuery);
    const { data: expenses } = useCollection<VendorExpense>(expensesQuery);

    const filteredData = useMemo(() => {
        const now = new Date();
        let startDate: Date;
        let endDate: Date = endOfDay(now);

        switch (timeFilter) {
            case 'daily':
                startDate = startOfDay(now);
                break;
            case 'weekly':
                startDate = startOfWeek(now);
                break;
            case 'yearly':
                startDate = startOfYear(now);
                endDate = endOfYear(now);
                break;
            case 'monthly':
            default:
                startDate = startOfMonth(now);
                endDate = endOfMonth(now);
                break;
        }

        const filteredBookings = bookings?.filter(b => {
            if (!b.createdAt) return false;
            // The 'createdAt' field can be a Firestore Timestamp.
            const confirmationDate = typeof b.createdAt.toDate === 'function' 
                ? b.createdAt.toDate() 
                : new Date(b.createdAt);
            return confirmationDate >= startDate && confirmationDate <= endDate;
        });

        const filteredExpenses = expenses?.filter(e => {
            const expenseDate = e.date.toDate();
            return expenseDate >= startDate && expenseDate <= endDate;
        });

        return { filteredBookings, filteredExpenses };
    }, [bookings, expenses, timeFilter]);
    
    const totalRevenue = useMemo(() => filteredData.filteredBookings?.reduce((acc, b) => acc + (b.amount || 0), 0) || 0, [filteredData.filteredBookings]);
    const totalExpenses = useMemo(() => filteredData.filteredExpenses?.reduce((acc, e) => acc + e.amount, 0) || 0, [filteredData.filteredExpenses]);
    const netProfit = totalRevenue - totalExpenses;

    const chartData = [{
        name: 'Performance',
        revenue: totalRevenue,
        expenses: totalExpenses,
        profit: netProfit > 0 ? netProfit : 0,
    }];
    
    const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

    async function onAddExpense(values: AddExpenseFormValues) {
        if (!expensesQuery) return;
        try {
            await addDoc(expensesQuery, {
                ...values,
                date: new Date(values.date),
            });
            toast({ title: 'Expense Added', description: `${values.itemName} has been added to your expenses.` });
            form.reset();
            setIsFormOpen(false);
        } catch (error) {
            console.error(error);
            toast({ variant: 'destructive', title: 'Error', description: 'Could not add expense.' });
        }
    }

    return (
        <div className="container py-12 md:py-16">
            <div className="mb-8">
                <Button variant="outline" asChild>
                    <Link href="/vendors/dashboard">Back to Dashboard</Link>
                </Button>
            </div>
            
             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                 <div>
                    <h1 className="font-headline text-4xl md:text-5xl font-bold flex items-center gap-4">
                        <BarChart2 className="w-10 h-10" />
                        Accounting
                    </h1>
                    <p className="text-muted-foreground mt-2">Track your revenue, expenses, and business performance.</p>
                </div>
                 <div className="flex items-center gap-2">
                     <Select value={timeFilter} onValueChange={setTimeFilter}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by time" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="daily">Daily</SelectItem>
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="yearly">Yearly</SelectItem>
                        </SelectContent>
                    </Select>
                     <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                        <DialogTrigger asChild>
                            <Button><Plus className="mr-2 h-4 w-4" />Add Expense</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Add a New Expense</DialogTitle>
                                <DialogDescription>Enter the details of your business expense below.</DialogDescription>
                            </DialogHeader>
                             <Form {...form}>
                                <form onSubmit={form.handleSubmit(onAddExpense)} className="space-y-4">
                                     <FormField
                                        control={form.control}
                                        name="itemName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Expense Name</FormLabel>
                                                <FormControl><Input placeholder="e.g., Office Rent" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                     <FormField
                                        control={form.control}
                                        name="category"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Category</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="Marketing">Marketing</SelectItem>
                                                        <SelectItem value="Travel">Travel</SelectItem>
                                                        <SelectItem value="Equipment">Equipment</SelectItem>
                                                        <SelectItem value="Office Supplies">Office Supplies</SelectItem>
                                                        <SelectItem value="Salaries">Salaries</SelectItem>
                                                        <SelectItem value="Utilities">Utilities</SelectItem>
                                                        <SelectItem value="Other">Other</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <FormField
                                            control={form.control}
                                            name="amount"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Amount (₹)</FormLabel>
                                                    <FormControl><Input type="number" placeholder="10000" {...field} /></FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                         <FormField
                                            control={form.control}
                                            name="date"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Date</FormLabel>
                                                    <FormControl><Input type="date" {...field} /></FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <DialogFooter>
                                        <Button type="submit">Save Expense</Button>
                                    </DialogFooter>
                                </form>
                            </Form>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3 mb-8">
                <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Total Revenue</CardTitle><Wallet /></CardHeader><CardContent><div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div></CardContent></Card>
                <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Total Expenses</CardTitle><ShoppingCart /></CardHeader><CardContent><div className="text-2xl font-bold">{formatCurrency(totalExpenses)}</div></CardContent></Card>
                <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Net Profit</CardTitle><TrendingUp /></CardHeader><CardContent><div className="text-2xl font-bold">{formatCurrency(netProfit)}</div></CardContent></Card>
            </div>
            
            <Card className="mb-8">
                <CardHeader><CardTitle>Performance Overview</CardTitle></CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis tickFormatter={(value) => `₹${value / 1000}k`} />
                            <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} formatter={(value: number) => formatCurrency(value)} />
                            <Legend />
                            <Bar dataKey="revenue" fill="hsl(var(--chart-1))" />
                            <Bar dataKey="expenses" fill="hsl(var(--chart-2))" />
                            <Bar dataKey="profit" fill="hsl(var(--chart-3))" />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader><CardTitle>Revenue Details</CardTitle></CardHeader>
                    <CardContent><Table><TableHeader><TableRow><TableHead>Customer</TableHead><TableHead>Date</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader><TableBody>
                        {filteredData.filteredBookings?.length ? filteredData.filteredBookings.map(b => (
                            <TableRow key={b.id}><TableCell>{b.customerName}</TableCell><TableCell>{new Date(b.eventDate).toLocaleDateString()}</TableCell><TableCell className="text-right">{formatCurrency(b.amount || 0)}</TableCell></TableRow>
                        )) : <TableRow><TableCell colSpan={3} className="h-24 text-center">No revenue this period.</TableCell></TableRow>}
                    </TableBody></Table></CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Expense Details</CardTitle></CardHeader>
                    <CardContent><Table><TableHeader><TableRow><TableHead>Item</TableHead><TableHead>Category</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader><TableBody>
                        {filteredData.filteredExpenses?.length ? filteredData.filteredExpenses.map(e => (
                             <TableRow key={e.id}><TableCell>{e.itemName}</TableCell><TableCell><Badge variant="outline">{e.category}</Badge></TableCell><TableCell className="text-right">{formatCurrency(e.amount)}</TableCell></TableRow>
                        )) : <TableRow><TableCell colSpan={3} className="h-24 text-center">No expenses this period.</TableCell></TableRow>}
                    </TableBody></Table></CardContent>
                </Card>
            </div>
        </div>
    );
}
