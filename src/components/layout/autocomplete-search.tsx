
'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import type { SearchableItem, Vendor } from '@/lib/types';
import { getSearchSuggestions, staticSearchableItems, createVendorSearchItems } from '@/lib/search-data';
import { cn } from '@/lib/utils';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';

export function AutocompleteSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchableItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const router = useRouter();
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const firestore = useFirestore();
  const vendorsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'vendors'), where('status', '==', 'Approved'));
  }, [firestore]);
  const { data: vendors } = useCollection<Vendor>(vendorsQuery);

  const allSearchableItems = useMemo(() => {
    const vendorItems = vendors ? createVendorSearchItems(vendors) : [];
    return [...vendorItems, ...staticSearchableItems];
  }, [vendors]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value.length > 1) {
      const newSuggestions = getSearchSuggestions(value, allSearchableItems);
      setSuggestions(newSuggestions);
      setIsOpen(true);
      setActiveIndex(-1);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prevIndex) =>
        prevIndex < suggestions.length - 1 ? prevIndex + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prevIndex) =>
        prevIndex > 0 ? prevIndex - 1 : suggestions.length - 1
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        router.push(suggestions[activeIndex].href);
        setIsOpen(false);
        setSearchQuery('');
      } else if (searchQuery.trim()) {
        router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
        setIsOpen(false);
        setSearchQuery('');
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (
      searchContainerRef.current &&
      !searchContainerRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [handleClickOutside]);

  return (
    <div className="relative w-full" ref={searchContainerRef}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search for vendors, services, and tools..."
          className="pl-10 h-12 w-full rounded-full bg-muted"
          value={searchQuery}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => searchQuery.length > 1 && setIsOpen(true)}
        />
      </div>
      {isOpen && suggestions.length > 0 && (
        <div className="absolute z-50 mt-2 w-full rounded-lg border bg-background shadow-lg">
          <ul className="py-2">
            {suggestions.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={item.href + item.name}>
                  <Link
                    href={item.href}
                    onClick={() => {
                        setIsOpen(false);
                        setSearchQuery('');
                    }}
                    className={cn(
                      'flex items-center gap-3 px-4 py-2 text-sm hover:bg-accent',
                      activeIndex === index && 'bg-accent'
                    )}
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
                    <div className="flex-grow">
                      <span>{item.name}</span>
                      {item.category && (
                        <span className="text-xs text-muted-foreground ml-2">
                          in {item.category}
                        </span>
                      )}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
