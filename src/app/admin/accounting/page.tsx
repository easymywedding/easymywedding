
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
import { collection, query, where, addDoc, serverTimestamp, deleteDoc, doc, setDoc } from 'firebase/firestore';
import { startOfMonth, endOfMonth, startOfYear, endOfYear } from 'date-fns';
import type { BookingRequest, VendorExpense, Vendor } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { BarChart2, Plus, Wallet, ShoppingCart, TrendingUp, Trash2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Checkbox } from '@/components/ui/checkbox';

const addExpenseSchema = z.object({
  itemName: z.string().min(2, { message: 'Item name is required.' }),
  category: z.string().optional(),
  newCategory: z.string().optional(),
  amount: z.coerce.number().min(1, { message: 'Amount must be greater than 0.' }),
  date: z.string().min(1, { message: 'Date is required.' }),
}).refine(data => data.category || data.newCategory, {
    message: "Please select or create a category.",
    path: ['category'],
});

type AddExpenseFormValues = z.infer<typeof addExpenseSchema>;

const addRevenueSchema = z.object({
  itemName: z.string().min(2, { message: 'Item name is required.' }),
  amount: z.coerce.number().min(1, { message: 'Amount must be greater than 0.' }),
  date: z.string().min(1, { message: 'Date is required.' }),
});

type AddRevenueFormValues = z.infer<typeof addRevenueSchema>;

export default function AdminAccountingPage() {
    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();
    const [selectedVendorId, setSelectedVendorId] = useState<string | null>(null);
    const [timeFilter, setTimeFilter] = useState('monthly');
    const [isExpenseFormOpen, setIsExpenseFormOpen] = useState(false);
    const [isRevenueFormOpen, setIsRevenueFormOpen] = useState(false);
    const [isCreatingNewCategory, setIsCreatingNewCategory] = useState(false);

    const expenseForm = useForm<AddExpenseFormValues>({
        resolver: zodResolver(addExpenseSchema),
        defaultValues: {
            itemName: '',
            date: new Date().toISOString().split('T')[0],
        }
    });

    const revenueForm = useForm<AddRevenueFormValues>({
        resolver: zodResolver(addRevenueSchema),
        defaultValues: {
            itemName: '',
            date: new Date().toISOString().split('T')[0],
        }
    });

    const allVendorsQuery = useMemoFirebase(() => (
        firestore ? collection(firestore, 'vendors') : null
    ), [firestore]);

    const { data: allVendors, isLoading: areVendorsLoading } = useCollection<Vendor>(allVendorsQuery);

    const bookingsQuery = useMemoFirebase(() => (
        selectedVendorId ? query(collection(firestore, 'bookingRequests'), where('vendorId', '==', selectedVendorId), where('status', '==', 'confirmed')) : null
    ), [selectedVendorId, firestore]);

    const expensesQuery = useMemoFirebase(() => (
        selectedVendorId ? collection(firestore, 'vendors', selectedVendorId, 'expenses') : null
    ), [selectedVendorId, firestore]);

    const { data: bookings, isLoading: areBookingsLoading } = useCollection<BookingRequest>(bookingsQuery);
    const { data: expenses, isLoading: areExpensesLoading } = useCollection<VendorExpense>(expensesQuery);
    
    const isLoading = areVendorsLoading || areBookingsLoading || areExpensesLoading;

    const expenseCategories = useMemo(() => {
        const defaultCats = ['Marketing', 'Travel', 'Equipment', 'Office Supplies', 'Salaries', 'Utilities', 'Other'];
        const customCats = expenses?.map(e => e.category) || [];
        return Array.from(new Set([...defaultCats, ...customCats]));
    }, [expenses]);

    const filteredData = useMemo(() => {
        const now = new Date();
        let startDate: Date;
        let endDate: Date = endOfMonth(now);

        switch (timeFilter) {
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
            const confirmationDate = b.createdAt.toDate();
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
        const category = values.newCategory || values.category;
        if (!category) {
            toast({ variant: 'destructive', title: 'Error', description: 'Category is required.' });
            return;
        }

        try {
            await addDoc(expensesQuery, {
                itemName: values.itemName,
                category,
                amount: values.amount,
                date: new Date(values.date),
            });
            toast({ title: 'Expense Added', description: `${values.itemName} has been added.` });
            expenseForm.reset();
            setIsExpenseFormOpen(false);
            setIsCreatingNewCategory(false);
        } catch (error) {
            console.error(error);
            toast({ variant: 'destructive', title: 'Error', description: 'Could not add expense.' });
        }
    }
    
    async function onAddRevenue(values: AddRevenueFormValues) {
        if (!selectedVendorId || !firestore) return;
        
        const manualRevenueData = {
            id: '', // Firestore will generate this
            customerId: 'admin_manual',
            customerName: 'Manual Entry',
            vendorId: selectedVendorId,
            vendorName: allVendors?.find(v => v.id === selectedVendorId)?.businessName || 'N/A',
            vendorCategory: 'Manual Revenue',
            eventDate: values.date,
            selectedPlan: values.itemName,
            amount: values.amount,
            status: 'confirmed',
            createdAt: new Date(values.date),
            customerNotified: false,
            vendorNotified: false,
        };
        
        try {
            const newDocRef = doc(collection(firestore, 'bookingRequests'));
            await setDoc(newDocRef, {...manualRevenueData, id: newDocRef.id});
            toast({ title: 'Revenue Added', description: `${values.itemName} has been added.` });
            revenueForm.reset();
            setIsRevenueFormOpen(false);
        } catch (error) {
            console.error(error);
            toast({ variant: 'destructive', title: 'Error', description: 'Could not add revenue.' });
        }
    }
    
     const handleDeleteExpense = async (expenseId: string) => {
        if (!selectedVendorId || !firestore) return;
        try {
            await deleteDoc(doc(firestore, 'vendors', selectedVendorId, 'expenses', expenseId));
            toast({ title: 'Expense Deleted' });
        } catch (error) {
            console.error(error);
            toast({ variant: 'destructive', title: 'Error deleting expense.' });
        }
    };
    
    const handleDeleteRevenue = async (bookingId: string) => {
        if (!firestore) return;
        try {
            await deleteDoc(doc(firestore, 'bookingRequests', bookingId));
            toast({ title: 'Revenue Deleted' });
        } catch (error) {
            console.error(error);
            toast({ variant: 'destructive', title: 'Error deleting revenue.' });
        }
    };

    return (
        <div className="container py-12 md:py-16">
            <div className="mb-8">
                <Button variant="outline" asChild>
                    <Link href="/admin/dashboard">Back to Dashboard</Link>
                </Button>
            </div>
            
             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                 <div>
                    <h1 className="font-headline text-4xl md:text-5xl font-bold flex items-center gap-4">
                        <BarChart2 className="w-10 h-10" />
                        Vendor Accounting
                    </h1>
                    <p className="text-muted-foreground mt-2">Oversee financial performance for vendors.</p>
                </div>
                 <div className="flex items-center gap-2">
                     <Select value={timeFilter} onValueChange={setTimeFilter}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by time" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="monthly">This Month</SelectItem>
                            <SelectItem value="yearly">This Year</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            
            <Card className="mb-8">
                <CardHeader>
                    <CardTitle>Select Vendor</CardTitle>
                    <CardDescription>Choose a vendor to view their financial dashboard.</CardDescription>
                </CardHeader>
                <CardContent>
                    {areVendorsLoading ? <Skeleton className="h-10 w-full" /> : (
                        <Select onValueChange={setSelectedVendorId}>
                            <SelectTrigger className="w-full md:w-1/2">
                                <SelectValue placeholder="Select a vendor..." />
                            </SelectTrigger>
                            <SelectContent>
                                {allVendors?.map(vendor => (
                                    <SelectItem key={vendor.id} value={vendor.id}>{vendor.businessName}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    )}
                </CardContent>
            </Card>

            {selectedVendorId && (
                <div className="space-y-8">
                    <div className="grid gap-6 md:grid-cols-3">
                        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Total Revenue</CardTitle><Wallet /></CardHeader><CardContent><div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div></CardContent></Card>
                        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Total Expenses</CardTitle><ShoppingCart /></CardHeader><CardContent><div className="text-2xl font-bold">{formatCurrency(totalExpenses)}</div></CardContent></Card>
                        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Net Profit</CardTitle><TrendingUp /></CardHeader><CardContent><div className="text-2xl font-bold">{formatCurrency(netProfit)}</div></CardContent></Card>
                    </div>
                    
                    <Card>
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
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle>Revenue Details</CardTitle>
                                <Dialog open={isRevenueFormOpen} onOpenChange={setIsRevenueFormOpen}>
                                    <DialogTrigger asChild><Button size="sm"><Plus className="mr-2 h-4 w-4" />Add Revenue</Button></DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader><DialogTitle>Add Manual Revenue</DialogTitle></DialogHeader>
                                        <Form {...revenueForm}>
                                            <form onSubmit={revenueForm.handleSubmit(onAddRevenue)} className="space-y-4 py-4">
                                                <FormField control={revenueForm.control} name="itemName" render={({ field }) => (<FormItem><FormLabel>Revenue Source</FormLabel><FormControl><Input placeholder="e.g., Sponsorship" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                                <div className="grid grid-cols-2 gap-4">
                                                    <FormField control={revenueForm.control} name="amount" render={({ field }) => (<FormItem><FormLabel>Amount (₹)</FormLabel><FormControl><Input type="number" placeholder="5000" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                                    <FormField control={revenueForm.control} name="date" render={({ field }) => (<FormItem><FormLabel>Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                                </div>
                                                <DialogFooter><Button type="submit">Save Revenue</Button></DialogFooter>
                                            </form>
                                        </Form>
                                    </DialogContent>
                                </Dialog>
                            </CardHeader>
                            <CardContent><Table><TableHeader><TableRow><TableHead>Customer/Source</TableHead><TableHead>Date</TableHead><TableHead className="text-right">Amount</TableHead><TableHead></TableHead></TableRow></TableHeader><TableBody>
                                {filteredData.filteredBookings?.length ? filteredData.filteredBookings.map(b => (
                                    <TableRow key={b.id}><TableCell>{b.customerName}</TableCell><TableCell>{new Date(b.eventDate).toLocaleDateString()}</TableCell><TableCell className="text-right">{formatCurrency(b.amount || 0)}</TableCell><TableCell><Button variant="ghost" size="icon" onClick={() => handleDeleteRevenue(b.id)}><Trash2 className="h-4 w-4 text-destructive"/></Button></TableCell></TableRow>
                                )) : <TableRow><TableCell colSpan={4} className="h-24 text-center">No revenue this period.</TableCell></TableRow>}
                            </TableBody></Table></CardContent>
                        </Card>
                        <Card>
                             <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle>Expense Details</CardTitle>
                                <Dialog open={isExpenseFormOpen} onOpenChange={(isOpen) => { setIsExpenseFormOpen(isOpen); if (!isOpen) setIsCreatingNewCategory(false); }}>
                                    <DialogTrigger asChild><Button size="sm"><Plus className="mr-2 h-4 w-4" />Add Expense</Button></DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader><DialogTitle>Add a New Expense</DialogTitle></DialogHeader>
                                        <Form {...expenseForm}>
                                            <form onSubmit={expenseForm.handleSubmit(onAddExpense)} className="space-y-4 py-4">
                                                <FormField control={expenseForm.control} name="itemName" render={({ field }) => (<FormItem><FormLabel>Expense Name</FormLabel><FormControl><Input placeholder="e.g., Office Rent" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                                
                                                <div className="flex items-center space-x-2">
                                                    <Checkbox id="new-category-toggle" checked={isCreatingNewCategory} onCheckedChange={(checked) => setIsCreatingNewCategory(Boolean(checked))} />
                                                    <label htmlFor="new-category-toggle" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Create new category</label>
                                                </div>

                                                {isCreatingNewCategory ? (
                                                    <FormField control={expenseForm.control} name="newCategory" render={({ field }) => (
                                                        <FormItem><FormLabel>New Category Name</FormLabel><FormControl><Input placeholder="e.g., Software Subscriptions" {...field} /></FormControl><FormMessage /></FormItem>
                                                    )} />
                                                ) : (
                                                    <FormField control={expenseForm.control} name="category" render={({ field }) => (
                                                        <FormItem><FormLabel>Category</FormLabel>
                                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                                <FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl>
                                                                <SelectContent>
                                                                    {expenseCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                                                </SelectContent>
                                                            </Select>
                                                        <FormMessage /></FormItem>
                                                    )} />
                                                )}

                                                <div className="grid grid-cols-2 gap-4">
                                                    <FormField control={expenseForm.control} name="amount" render={({ field }) => (<FormItem><FormLabel>Amount (₹)</FormLabel><FormControl><Input type="number" placeholder="10000" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                                    <FormField control={expenseForm.control} name="date" render={({ field }) => (<FormItem><FormLabel>Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                                </div>
                                                <DialogFooter><Button type="submit">Save Expense</Button></DialogFooter>
                                            </form>
                                        </Form>
                                    </DialogContent>
                                </Dialog>
                            </CardHeader>
                            <CardContent><Table><TableHeader><TableRow><TableHead>Item</TableHead><TableHead>Category</TableHead><TableHead className="text-right">Amount</TableHead><TableHead></TableHead></TableRow></TableHeader><TableBody>
                                {filteredData.filteredExpenses?.length ? filteredData.filteredExpenses.map(e => (
                                    <TableRow key={e.id}><TableCell>{e.itemName}</TableCell><TableCell><Badge variant="outline">{e.category}</Badge></TableCell><TableCell className="text-right">{formatCurrency(e.amount)}</TableCell><TableCell><Button variant="ghost" size="icon" onClick={() => handleDeleteExpense(e.id)}><Trash2 className="h-4 w-4 text-destructive"/></Button></TableCell></TableRow>
                                )) : <TableRow><TableCell colSpan={4} className="h-24 text-center">No expenses this period.</TableCell></TableRow>}
                            </TableBody></Table></CardContent>
                        </Card>
                    </div>
                </div>
            )}
        </div>
    );
}
