import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { NilavilakkuIcon } from '@/components/icons/nilavilakku-icon';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export function Header() {
  return (
    <header
      className={cn(
        'bg-background/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b'
      )}
    >
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2 mr-6">
          <NilavilakkuIcon className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg">
            Ease My Wedding
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-4 text-sm font-medium">
          <Link
            href="/"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </Link>
          <Link
            href="/vendors"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Vendors
          </Link>
          <Link
            href="/wedding-tips"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Wedding Tips
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end gap-4">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="pl-9 w-40 md:w-64"
            />
          </div>
          <Button>Login</Button>
        </div>
      </div>
    </header>
  );
}
