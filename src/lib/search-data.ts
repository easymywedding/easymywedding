
import { vendors, vendorCategories, planningTools } from '@/lib/data';
import type { SearchableItem } from '@/lib/types';
import { Camera, Users } from 'lucide-react';

const allSearchableItems: SearchableItem[] = [
  ...vendors.map(
    (vendor): SearchableItem => ({
      type: 'Vendor',
      name: vendor.businessName,
      category: vendor.service,
      href: `/vendors/${vendor.categorySlug}/${vendor.id}`,
      icon: Camera,
    })
  ),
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

export const getSearchSuggestions = (query: string): SearchableItem[] => {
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
