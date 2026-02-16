
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { vendorCategories, keralaCities } from '@/lib/data';

export function UnifiedSearchPill() {
  const router = useRouter();
  const [category, setCategory] = useState('');
  const [city, setCity] = useState('');

  const handleSearch = () => {
    if (category || city) {
      const params = new URLSearchParams();
      if (category) params.set('category', category);
      if (city) params.set('city', city);
      router.push(`/search?${params.toString()}`);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col md:flex-row items-center bg-white/10 backdrop-blur-xl rounded-2xl md:rounded-full p-2 md:p-1.5 shadow-2xl border border-white/20">
      <div className="flex-1 flex flex-col md:flex-row items-center w-full">
        <div className="flex-1 flex items-center px-4 py-2 md:py-0 w-full border-b md:border-b-0 md:border-r border-white/10">
          <span className="text-white/60 text-sm whitespace-nowrap mr-2 hidden sm:inline">I am looking for</span>
          <Select onValueChange={setCategory}>
            <SelectTrigger className="bg-transparent border-none text-white focus:ring-0 focus:ring-offset-0 h-auto p-0 text-base md:text-lg font-medium placeholder:text-white/40">
              <SelectValue placeholder="Photographers" />
            </SelectTrigger>
            <SelectContent>
              {vendorCategories.filter(c => !c.hidden).map((cat) => (
                <SelectItem key={cat.slug} value={cat.slug}>{cat.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex-1 flex items-center px-4 py-2 md:py-0 w-full">
          <span className="text-white/60 text-sm whitespace-nowrap mr-2 hidden sm:inline">in</span>
          <Select onValueChange={setCity}>
            <SelectTrigger className="bg-transparent border-none text-white focus:ring-0 focus:ring-offset-0 h-auto p-0 text-base md:text-lg font-medium placeholder:text-white/40">
              <SelectValue placeholder="Kochi" />
            </SelectTrigger>
            <SelectContent>
              {keralaCities.map((city) => (
                <SelectItem key={city} value={city}>{city}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button 
        onClick={handleSearch}
        size="lg" 
        className="w-full md:w-auto rounded-full bg-primary hover:bg-primary/90 text-white px-8 h-12 md:h-14 font-semibold shadow-lg transition-transform active:scale-95"
      >
        <Search className="mr-2 h-5 w-5" />
        Find Magic
      </Button>
    </div>
  );
}
