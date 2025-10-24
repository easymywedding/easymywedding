import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { NilavilakkuIcon } from '@/components/icons/nilavilakku-icon';
import { cn } from '@/lib/utils';

export function Header() {
  return (
    <header className={cn("bg-background/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b", "bg-indigo-900/80 border-indigo-700")}>
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2 mr-6">
          <NilavilakkuIcon className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg">Ease My Wedding</span>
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
        <div className="flex flex-1 items-center justify-end gap-2">
          <Button asChild>
            <Link href="/register">Vendor Registration</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
