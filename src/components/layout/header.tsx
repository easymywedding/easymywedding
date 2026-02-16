'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { NilavilakkuIcon } from '@/components/icons/nilavilakku-icon';
import { cn } from '@/lib/utils';
import {
  Heart,
  Settings,
  Shield,
  Trash2,
  LifeBuoy,
  User as UserIcon,
  LogOut,
  LayoutGrid,
  Menu,
  ChevronDown,
  Phone,
  HelpCircle,
  Bell,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import React, { useState, useEffect } from 'react';
import { useUser, useFirestore, useDoc, useMemoFirebase, useCollection } from '@/firebase';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuGroup,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { getAuth, signOut } from 'firebase/auth';
import { doc, collection, query, where, updateDoc } from 'firebase/firestore';
import type { UserProfile, BookingRequest } from '@/lib/types';
import { planningTools } from '@/lib/data';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { usePathname } from 'next/navigation';

export function Header({ setIsLoading }: { setIsLoading: (isLoading: boolean) => void; }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { user } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [user, firestore]
  );
  const { data: userData } = useDoc<UserProfile>(userDocRef);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    const auth = getAuth();
    await signOut(auth);
    window.location.href = '/';
  };

  const notificationsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    const role = userData?.role;
    if (role === 'Vendor') {
      return query(collection(firestore, 'bookingRequests'), where('vendorId', '==', user.uid), where('vendorNotified', '==', false));
    }
    if (role === 'Customer') {
      return query(collection(firestore, 'bookingRequests'), where('customerId', '==', user.uid), where('customerNotified', '==', false), where('status', 'in', ['confirmed', 'rejected']));
    }
    return null;
  }, [firestore, user, userData]);

  const { data: notifications } = useCollection<BookingRequest>(notificationsQuery);

  const handleOpenNotifications = async () => {
    if (!notifications || notifications.length === 0 || !firestore) return;
    for (const notif of notifications) {
      const notifRef = doc(firestore, 'bookingRequests', notif.id);
      const fieldToUpdate = userData?.role === 'Vendor' ? { vendorNotified: true } : { customerNotified: true };
      await updateDoc(notifRef, fieldToUpdate);
    }
  };

  return (
    <header className={cn(
      "fixed top-0 z-50 w-full transition-all duration-300",
      isScrolled ? "bg-background/80 backdrop-blur-md border-b py-2 shadow-sm" : "bg-transparent py-4"
    )}>
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <NilavilakkuIcon className={cn("h-8 w-8 transition-colors", isScrolled ? "text-primary" : "text-white")} />
            <span className={cn("font-bold font-headline text-2xl transition-colors", isScrolled ? "text-foreground" : "text-white")}>
              Ease My Wedding
            </span>
          </Link>

          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="gap-2">
              <NavigationMenuItem>
                <Link href="/vendors" className={cn(navigationMenuTriggerStyle(), "bg-transparent hover:bg-white/10", !isScrolled && "text-white hover:text-white")}>
                  Vendors
                </Link>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <NavigationMenuTrigger className={cn("bg-transparent hover:bg-white/10", !isScrolled && "text-white hover:text-white data-[state=open]:text-foreground")}>
                  Planning Tools
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {planningTools.map((tool) => (
                      <li key={tool.name}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={tool.href}
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="flex items-center gap-2 text-sm font-medium leading-none">
                              <tool.icon className="h-4 w-4 text-primary" />
                              {tool.name}
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              {tool.description}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/blog" className={cn(navigationMenuTriggerStyle(), "bg-transparent hover:bg-white/10", !isScrolled && "text-white hover:text-white")}>
                  Blog
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/wedding-tips" className={cn(navigationMenuTriggerStyle(), "bg-transparent hover:bg-white/10", !isScrolled && "text-white hover:text-white")}>
                  Advice
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center gap-4">
          {user && (
            <DropdownMenu onOpenChange={(open) => open && handleOpenNotifications()}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className={cn("relative rounded-full", !isScrolled && "text-white hover:bg-white/10")}>
                  <Bell className="h-5 w-5" />
                  {notifications && notifications.length > 0 && (
                    <span className="absolute top-2 right-2 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="max-h-96 overflow-y-auto p-2">
                  {notifications && notifications.length > 0 ? notifications.map((notif) => (
                    <Link key={notif.id} href={userData?.role === 'Vendor' ? '/vendors/dashboard/bookings' : '/my-team'} className="block p-3 rounded-md hover:bg-accent text-sm mb-1">
                      {userData?.role === 'Vendor' ? `New booking from ${notif.customerName}` : `Booking for ${notif.vendorName} is ${notif.status}`}
                    </Link>
                  )) : <p className="text-center py-4 text-muted-foreground text-sm">No new notifications</p>}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full ring-2 ring-primary/20">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={user.photoURL ?? ''} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {user.email?.[0].toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64" align="end">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{userData?.brideName ? `${userData.brideName} & ${userData.groomName}` : user.email}</p>
                    <p className="text-xs text-muted-foreground">{userData?.role || 'Customer'}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {userData?.role === 'Admin' ? (
                  <DropdownMenuItem asChild><Link href="/admin/dashboard"><ShieldCheck className="mr-2 h-4 w-4" /> Admin Panel</Link></DropdownMenuItem>
                ) : userData?.role === 'Vendor' ? (
                  <DropdownMenuItem asChild><Link href="/vendors/dashboard"><LayoutGrid className="mr-2 h-4 w-4" /> Vendor Panel</Link></DropdownMenuItem>
                ) : (
                  <>
                    <DropdownMenuItem asChild><Link href="/welcome"><UserIcon className="mr-2 h-4 w-4" /> Profile</Link></DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <div className="grid grid-cols-3 gap-1 p-2">
                      {planningTools.map(tool => (
                        <Link key={tool.name} href={tool.href} className="flex flex-col items-center p-2 rounded-md hover:bg-accent group">
                          <tool.icon className="h-4 w-4 mb-1 text-muted-foreground group-hover:text-primary transition-colors" />
                          <span className="text-[10px]">{tool.name}</span>
                        </Link>
                      ))}
                    </div>
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive"><LogOut className="mr-2 h-4 w-4" /> Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild variant={isScrolled ? "default" : "outline"} className={cn("rounded-full px-6", !isScrolled && "text-white border-white hover:bg-white hover:text-black")}>
              <Link href="/login">Login</Link>
            </Button>
          )}

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={cn("lg:hidden", !isScrolled && "text-white hover:bg-white/10")}>
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/vendors" className="text-lg font-semibold">Find Vendors</Link>
                <Link href="/blog" className="text-lg font-semibold">Wedding Blog</Link>
                <Link href="/checklist" className="text-lg font-semibold">Planning Checklist</Link>
                <Link href="/budget" className="text-lg font-semibold">Budget Manager</Link>
                <Link href="/guests" className="text-lg font-semibold">Guest List</Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
