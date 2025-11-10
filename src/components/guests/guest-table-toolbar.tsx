'use client';

import { Table } from '@tanstack/react-table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Plus } from 'lucide-react';
import type { Guest } from '@/lib/types';

interface GuestTableToolbarProps {
  table: Table<Guest>;
  openAddGuestDialog: () => void;
}

export function GuestTableToolbar({
  table,
  openAddGuestDialog,
}: GuestTableToolbarProps) {
  const categories = [
    "Bride's Family",
    "Groom's Family",
    "Bride's Friend",
    "Groom's Friend",
    "Mutual Friend",
    'Work Colleague',
    'Neighbors',
    "Papa's Friend",
    "Mom's Friends",
    "Brother's Friends",
    "Sister's Friends",
  ];
  const statuses = ['Pending', 'Sent', 'Attending', 'Declined'];

  const handleFilterChange = (columnId: string, value: string | null) => {
    table.getColumn(columnId)?.setFilterValue(value);
  }

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        <Input
          placeholder="Filter by name..."
          value={(table.getColumn('name')?.getFilterValue() as string) ?? ''}
          onChange={(event) =>
            table.getColumn('name')?.setFilterValue(event.target.value)
          }
          className="h-8 w-[150px] lg:w-[250px]"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-8">
              Category
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuCheckboxItem
                checked={!table.getColumn('category')?.getFilterValue()}
                onCheckedChange={() => handleFilterChange('category', null)}
            >
                All
            </DropdownMenuCheckboxItem>
            {categories.map((category) => (
              <DropdownMenuCheckboxItem
                key={category}
                checked={table.getColumn('category')?.getFilterValue() === category}
                onCheckedChange={() => handleFilterChange('category', category)}
              >
                {category}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
         <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-8">
              Status
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
             <DropdownMenuCheckboxItem
                checked={!table.getColumn('status')?.getFilterValue()}
                onCheckedChange={() => handleFilterChange('status', null)}
            >
                All
            </DropdownMenuCheckboxItem>
            {statuses.map((status) => (
              <DropdownMenuCheckboxItem
                key={status}
                 checked={table.getColumn('status')?.getFilterValue() === status}
                onCheckedChange={() => handleFilterChange('status', status)}
              >
                {status}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Button onClick={openAddGuestDialog}>
        <Plus className="mr-2 h-4 w-4" /> Add Guest
      </Button>
    </div>
  );
}
