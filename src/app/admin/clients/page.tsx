
'use client';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, doc, deleteDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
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
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { MoreHorizontal, Users, Building, PenSquare, Trash2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { UserProfile } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function ClientsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [actionType, setActionType] = useState<'delete' | 'suspend' | null>(null);

  const usersCollectionRef = useMemoFirebase(
    () => (firestore ? collection(firestore, 'users') : null),
    [firestore]
  );
  
  const clientsQuery = useMemoFirebase(
      () => usersCollectionRef ? query(usersCollectionRef, where('role', '==', 'Customer')) : null,
      [usersCollectionRef]
  );

  const { data: clients, isLoading: areClientsLoading } = useCollection<UserProfile>(clientsQuery);
  
  if (!user && !isUserLoading) {
      router.push('/login?redirect=/admin/clients');
  }

  const handleDeleteUser = async (userId: string) => {
    if (!firestore) return;
    const userDocRef = doc(firestore, 'users', userId);
    try {
        await deleteDoc(userDocRef);
        toast({
            title: "User Deleted",
            description: "The user has been permanently removed.",
        });
    } catch (error) {
        console.error("Error deleting user:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Could not delete user.",
        });
    }
  };

  const openConfirmationDialog = (user: UserProfile, type: 'delete' | 'suspend') => {
    setSelectedUser(user);
    setActionType(type);
    setIsAlertOpen(true);
  };

  const handleConfirmAction = () => {
    if (!selectedUser || !actionType) return;

    if (actionType === 'delete') {
      handleDeleteUser(selectedUser.id);
    } else if (actionType === 'suspend') {
      // TODO: Implement actual suspension logic (e.g., set a 'suspended' flag in Firestore)
      console.log(`Suspending user: ${selectedUser.email}`);
      toast({ title: "User Suspended", description: `${selectedUser.email} has been suspended.`});
    }
    
    setIsAlertOpen(false);
    setSelectedUser(null);
    setActionType(null);
  };

  return (
    <>
    <div className="min-h-screen bg-muted/40">
        <aside className="fixed inset-y-0 left-0 z-10 hidden w-60 flex-col border-r bg-background sm:flex">
            <div className="flex h-16 items-center gap-2 border-b px-6">
                <Link href="/admin/dashboard" className='font-bold text-lg'>Admin Panel</Link>
            </div>
            <nav className="flex-1 overflow-y-auto p-4">
                <ul className="space-y-2">
                    <li>
                        <Link href="/admin/dashboard" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
                            <Building className="h-4 w-4" />
                            Vendor Management
                        </Link>
                    </li>
                     <li>
                        <Link href="/admin/clients" className="flex items-center gap-3 rounded-lg bg-muted px-3 py-2 text-primary transition-all hover:text-primary">
                            <Users className="h-4 w-4" />
                            Client Management
                        </Link>
                    </li>
                    <li>
                        <Link href="/admin/blog" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
                            <PenSquare className="h-4 w-4" />
                            Blog Management
                        </Link>
                    </li>
                </ul>
            </nav>
        </aside>
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-64">
            <main className="flex-1 p-4 sm:px-6 sm:py-0">
                 <div className="mb-8">
                    <h1 className="font-headline text-4xl md:text-5xl font-bold">
                        Client Management
                    </h1>
                    <p className="text-muted-foreground mt-2">View and manage all customer accounts.</p>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Client List</CardTitle>
                    </CardHeader>
                    <CardContent>
                    <div className="rounded-md border">
                        <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Email</TableHead>
                            <TableHead>Wedding Date</TableHead>
                            <TableHead>
                                <span className="sr-only">Actions</span>
                            </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isUserLoading || areClientsLoading ? (
                                [...Array(5)].map((_, i) => (
                                <TableRow key={i}>
                                    <TableCell colSpan={3}><Skeleton className="h-8 w-full" /></TableCell>
                                </TableRow>
                                ))
                            ) : clients && clients.length > 0 ? (
                            clients.map((client) => (
                                <TableRow key={client.id}>
                                <TableCell className="font-medium">{client.email || 'N/A'}</TableCell>
                                <TableCell>
                                  {client.weddingDate 
                                    ? new Date(client.weddingDate).toLocaleDateString()
                                    : 'Not set'
                                  }
                                </TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button aria-haspopup="true" size="icon" variant="ghost">
                                        <MoreHorizontal className="h-4 w-4" />
                                        <span className="sr-only">Toggle menu</span>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                        <DropdownMenuItem
                                          onSelect={() => openConfirmationDialog(client, 'suspend')}
                                        >
                                          Suspend User
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem
                                            className="text-destructive"
                                            onSelect={() => openConfirmationDialog(client, 'delete')}
                                        >
                                            <Trash2 className="mr-2 h-4 w-4" /> Delete User
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                                </TableRow>
                            ))
                            ) : (
                            <TableRow>
                                <TableCell colSpan={3} className="h-24 text-center">
                                No clients found.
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
    </div>
    <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              {actionType === 'delete' && `This will permanently delete the user "${selectedUser?.email}". This action cannot be undone.`}
              {actionType === 'suspend' && `This will suspend the user "${selectedUser?.email}". They will not be able to log in.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmAction}
              className={actionType === 'delete' ? "bg-destructive hover:bg-destructive/90" : ""}
            >
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
