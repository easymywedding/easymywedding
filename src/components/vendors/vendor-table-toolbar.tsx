
'use client';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { vendorCategories, keralaCities } from '@/lib/data';
import { X } from 'lucide-react';

type Filters = {
    name: string;
    category: string;
    city: string;
    status: string;
    dateRange: string;
};

interface VendorTableToolbarProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
}

const statuses = ['Pending', 'Approved', 'Rejected', 'Suspended'];

export function VendorTableToolbar({ filters, onFilterChange }: VendorTableToolbarProps) {
  
  const handleInputChange = (field: keyof Filters, value: string) => {
    // If user selects the placeholder value, treat it as an empty string for filtering
    const effectiveValue = value === 'all' ? '' : value;
    onFilterChange({ ...filters, [field]: effectiveValue });
  };

  const clearFilters = () => {
    onFilterChange({ name: '', category: '', city: '', status: '', dateRange: '' });
  };

  const isFiltered = Object.values(filters).some(value => value !== '');

  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex flex-1 items-center space-x-2">
        <Input
          placeholder="Filter by name..."
          value={filters.name}
          onChange={(event) => handleInputChange('name', event.target.value)}
          className="h-8 w-[150px] lg:w-[250px]"
        />
        <Select value={filters.category || 'all'} onValueChange={(value) => handleInputChange('category', value)}>
            <SelectTrigger className="h-8 w-[150px]">
                <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {vendorCategories.filter(cat => !cat.hidden).map(cat => (
                    <SelectItem key={cat.slug} value={cat.name}>{cat.name}</SelectItem>
                ))}
            </SelectContent>
        </Select>
         <Select value={filters.city || 'all'} onValueChange={(value) => handleInputChange('city', value)}>
            <SelectTrigger className="h-8 w-[150px]">
                <SelectValue placeholder="City" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                {keralaCities.map(city => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                ))}
            </SelectContent>
        </Select>
        <Select value={filters.status || 'all'} onValueChange={(value) => handleInputChange('status', value)}>
            <SelectTrigger className="h-8 w-[120px]">
                <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {statuses.map(status => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                ))}
            </SelectContent>
        </Select>
        <Select value={filters.dateRange || 'all'} onValueChange={(value) => handleInputChange('dateRange', value)}>
            <SelectTrigger className="h-8 w-[150px]">
                <SelectValue placeholder="Date Joined" />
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
    </div>
  );
}
