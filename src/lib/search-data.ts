

import { vendorCategories, planningTools } from '@/lib/data';
import type { SearchableItem, Vendor } from '@/lib/types';
import { Camera } from 'lucide-react';

// This function will be used to build search items from Firestore data.
export const createVendorSearchItems = (vendors: Vendor[]): SearchableItem[] => {
    return vendors.map(vendor => ({
        type: 'Vendor',
        name: vendor.businessName,
        category: vendor.category,
        href: `/vendors/${vendor.categorySlug}/${vendor.slug}`,
        icon: Camera, // Default icon
    }));
};

const staticSearchableItems: SearchableItem[] = [
  ...vendorCategories
    .filter((cat) => !cat.hidden)
    .map(
      (category): SearchableItem => ({
        type: 'Category',
        name: category.name,
        category: 'Vendor Category',
        href: `/vendors/${category.slug}`,
        icon: category.icon,
      })
    ),
  ...planningTools.map(
    (tool): SearchableItem => ({
      type: 'Tool',
      name: tool.name,
      category: 'Planning Tool',
      href: tool.href,
      icon: tool.icon,
    })
  ),
];

// Note: The `getSearchSuggestions` function will now need to be called with live vendor data.
// This change will be made in the component that uses it (`AutocompleteSearch`).
// For now, we'll keep the static structure but we've added the function to create dynamic items.

export const getSearchSuggestions = (query: string, allSearchableItems: SearchableItem[]): SearchableItem[] => {
  if (!query) {
    return [];
  }

  const lowerCaseQuery = query.toLowerCase();

  return allSearchableItems
    .filter(
      (item) =>
        item.name.toLowerCase().includes(lowerCaseQuery) ||
        (item.category && item.category.toLowerCase().includes(lowerCaseQuery))
    )
    .slice(0, 7); // Limit to 7 suggestions
};

export { staticSearchableItems };
