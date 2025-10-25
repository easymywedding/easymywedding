'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { NilavilakkuIcon } from '@/components/icons/nilavilakku-icon';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { vendorMenu } from '@/lib/data';
import React from 'react';

const ListItem = React.forwardRef<
  React.ElementRef<'a'>,
  React.ComponentPropsWithoutRef<'a'>
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = 'ListItem';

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
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <Link href="/" legacyBehavior passHref>
                <NavigationMenuLink
                  className={cn(
                    'text-muted-foreground transition-colors hover:text-foreground',
                    'h-10 w-max inline-flex items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium'
                  )}
                >
                  Home
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/vendors" legacyBehavior passHref>
                <NavigationMenuLink
                  className={cn(
                    'text-muted-foreground transition-colors hover:text-foreground',
                    'h-10 w-max inline-flex items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium'
                  )}
                >
                  Vendors
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/wedding-tips" legacyBehavior passHref>
                <NavigationMenuLink
                  className={cn(
                    'text-muted-foreground transition-colors hover:text-foreground',
                    'h-10 w-max inline-flex items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium'
                  )}
                >
                  Wedding Tips
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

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
