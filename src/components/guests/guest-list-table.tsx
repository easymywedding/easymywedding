'use client';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  SortingState,
  ColumnFiltersState,
} from '@tanstack/react-table';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import type { Guest } from '@/lib/types';
import { GuestTableToolbar } from './guest-table-toolbar';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { AddGuestForm } from './add-guest-form';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../ui/alert-dialog';

interface GuestListTableProps {
  data: Guest[];
  onDataChange: (data: Guest[]) => void;
}

export function GuestListTable({ data, onDataChange }: GuestListTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleAddGuest = (guestData: Omit<Guest, 'id'>) => {
    const newGuest: Guest = {
      id: `guest_${Date.now()}`,
      ...guestData,
    };
    onDataChange([...data, newGuest]);
    setIsFormOpen(false);
  };

  const handleEditGuest = (guestData: Omit<Guest, 'id'>) => {
    if (!editingGuest) return;
    const updatedGuests = data.map((g) =>
      g.id === editingGuest.id ? { ...editingGuest, ...guestData } : g
    );
    onDataChange(updatedGuests);
    setEditingGuest(null);
    setIsFormOpen(false);
  };

  const handleDeleteGuest = (guestId: string) => {
    const updatedGuests = data.filter((g) => g.id !== guestId);
    onDataChange(updatedGuests);
  };

  const openEditDialog = (guest: Guest) => {
    setEditingGuest(guest);
    setIsFormOpen(true);
  };

  const columns: ColumnDef<Guest>[] = [
    {
      accessorKey: 'name',
      header: 'Name',
    },
    {
      accessorKey: 'category',
      header: 'Category',
      cell: ({ row }) => (
        <Badge variant="secondary">{row.original.category}</Badge>
      ),
    },
    {
        accessorKey: 'side',
        header: 'Side',
        cell: ({ row }) => (
          <Badge variant={row.original.side === 'Bride' ? 'default' : row.original.side === 'Groom' ? 'outline' : 'secondary'}>
            {row.original.side}
          </Badge>
        ),
      },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const status = row.original.status;
        return (
          <div className="flex items-center gap-2">
            <span
              className={cn('h-2 w-2 rounded-full', {
                'bg-yellow-500': status === 'Pending',
                'bg-blue-500': status === 'Sent',
                'bg-green-500': status === 'Attending',
                'bg-red-500': status === 'Declined',
              })}
            />
            {status}
          </div>
        );
      },
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const guest = row.original;
        const [isAlertOpen, setIsAlertOpen] = useState(false);
        return (
          <div className="text-right">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => openEditDialog(guest)}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-red-500"
                  onSelect={() => setIsAlertOpen(true)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete "{guest.name}" from your guest
                    list.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => handleDeleteGuest(guest.id)}>
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        );
      },
    },
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
    },
  });

  return (
    <div>
      <Dialog
        open={isFormOpen}
        onOpenChange={(isOpen) => {
          setIsFormOpen(isOpen);
          if (!isOpen) {
            setEditingGuest(null);
          }
        }}
      >
        <GuestTableToolbar
          table={table}
          openAddGuestDialog={() => setIsFormOpen(true)}
        />
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingGuest ? 'Edit Guest' : 'Add a New Guest'}
            </DialogTitle>
          </DialogHeader>
          <AddGuestForm
            onSubmit={editingGuest ? handleEditGuest : handleAddGuest}
            defaultValues={editingGuest || {}}
          />
        </DialogContent>
      </Dialog>
      <div className="rounded-md border mt-4">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No guests found. Click "Add Guest" to start building your list.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
