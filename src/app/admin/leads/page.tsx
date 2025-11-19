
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
import { MoreHorizontal, FileText, CheckCircle, Clock } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Lead } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const mockLeads: Lead[] = [
  {
    id: 'lead1',
    customerId: 'cust1',
    customerName: 'Anjali Sharma',
    vendorId: 'vendor1',
    vendorName: 'Pixel Perfect Snaps',
    service: 'Photography',
    message: 'Inquiring about wedding photography packages for December.',
    status: 'New',
    createdAt: new Date(),
  },
  {
    id: 'lead2',
    customerId: 'cust2',
    customerName: 'Rohan Verma',
    vendorId: 'vendor2',
    vendorName: 'Taste of Tradition',
    service: 'Catering',
    message: 'Need a quote for a sadhya for 300 guests.',
    status: 'Contacted',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'lead3',
    customerId: 'cust3',
    customerName: 'Priya Nair',
    vendorId: 'vendor3',
    vendorName: 'Glamour by Geetha',
    service: 'Makeup Artist',
    message: 'Checking availability for bridal makeup on Jan 15th.',
    status: 'In-progress',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'lead4',
    customerId: 'cust4',
    customerName: 'Sameer Kumar',
    vendorId: 'vendor1',
    vendorName: 'Pixel Perfect Snaps',
    service: 'Photography',
    message: 'Follow-up on the premium package details.',
    status: 'Converted',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
  },
    {
    id: 'lead5',
    customerId: 'cust5',
    customerName: 'Meera Das',
    vendorId: 'vendor4',
    vendorName: 'EventMakers Kochi',
    service: 'Wedding Planner',
    message: 'Looking for a full wedding planning service for a 500-guest wedding.',
    status: 'Closed',
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
  },
];

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const { toast } = useToast();

  const handleStatusChange = (leadId: string, status: Lead['status']) => {
    // This is a mock update. In a real app, this would update Firestore.
    setLeads(leads.map(lead => (lead.id === leadId ? { ...lead, status } : lead)));
    toast({
      title: 'Status Updated',
      description: `Lead status has been changed to "${status}".`,
    });
  };

  const getStatusVariant = (status: Lead['status']) => {
    switch (status) {
      case 'New': return 'default';
      case 'Contacted': return 'secondary';
      case 'In-progress': return 'outline';
      case 'Converted': return 'default'; // A success-like variant would be better
      case 'Closed': return 'destructive';
      default: return 'outline';
    }
  };
  
    const getStatusIcon = (status: Lead['status']) => {
    switch (status) {
      case 'New': return <FileText className="h-4 w-4" />;
      case 'Contacted': return <Clock className="h-4 w-4" />;
      case 'In-progress': return <Clock className="h-4 w-4" />;
      case 'Converted': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'Closed': return <CheckCircle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };


  return (
    <div className="min-h-screen bg-muted/40">
      <main className="flex-1 p-4 sm:px-6 sm:py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-headline text-4xl md:text-5xl font-bold">
              Lead Management
            </h1>
            <p className="text-muted-foreground mt-2">Track and manage all customer inquiries.</p>
            <div className="mt-4">
              <Button variant="outline" asChild>
                <Link href="/admin/dashboard">Back to Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>All Leads</CardTitle>
            <CardDescription>A list of all customer inquiries from the platform.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leads.map((lead) => (
                    <TableRow key={lead.id}>
                      <TableCell className="font-medium">{lead.customerName}</TableCell>
                      <TableCell>{lead.vendorName}</TableCell>
                      <TableCell><Badge variant="outline">{lead.service}</Badge></TableCell>
                      <TableCell>
                         <Badge variant={getStatusVariant(lead.status)} className="gap-1">
                          {getStatusIcon(lead.status)}
                          {lead.status}
                        </Badge>
                      </TableCell>
                       <TableCell>{new Date(lead.createdAt).toLocaleDateString()}</TableCell>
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
                            <DropdownMenuItem onSelect={() => handleStatusChange(lead.id, 'New')}>New</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => handleStatusChange(lead.id, 'Contacted')}>Contacted</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => handleStatusChange(lead.id, 'In-progress')}>In-progress</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => handleStatusChange(lead.id, 'Converted')}>Converted</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => handleStatusChange(lead.id, 'Closed')}>Closed</DropdownMenuItem>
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

    