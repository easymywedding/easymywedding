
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
  Users,
  Wallet,
  BookOpen,
  Globe,
  Camera,
  Menu,
  ChevronDown,
  Phone,
  HelpCircle,
  Bell,
  ShieldCheck,
  FileText,
  MessageSquare,
  CheckCircle,
} from 'lucide-react';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuLink,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { vendorMenu, planningTools, brideMenu, groomMenu, preweddingMenu } from '@/lib/data';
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
import { HeartHandshake } from '../icons/heart-handshake-icon';
import { FacebookIcon, InstagramIcon, XIcon } from '../icons/social-icons';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { AutocompleteSearch } from './autocomplete-search';
import { usePathname, useRouter } from 'next/navigation';


const ListItem = React.forwardRef<
  React.ElementRef<'a'>,
  React.ComponentPropsWithoutRef<'a'> & { icon?: React.ElementType }
>(({ className, title, icon: Icon, children, ...props }, ref) => {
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
          <div className="flex items-center gap-2">
            {Icon && <Icon className="h-5 w-5 text-primary" />}
            <div className="text-sm font-medium leading-none">{title}</div>
          </div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground ml-7">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = 'ListItem';

const UserMenu = () => {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const userDocRef = useMemoFirebase(
      () => (user ? doc(firestore, 'users', user.uid) : null),
      [user, firestore]
    );
    const { data: userData, isLoading: isUserDataLoading } = useDoc<UserProfile & { role?: string }>(userDocRef);

    const handleLogout = async () => {
        const auth = getAuth();
        await signOut(auth);
        // Using window.location to force a full page reload to clear all states
        window.location.href = '/';
    };

    if (isUserLoading || (user && isUserDataLoading)) {
        return <div className="h-9 w-9 bg-muted rounded-full animate-pulse" />
    }
    
    const userRole = userData?.role;

    const renderAdminMenu = () => (
      <>
        <DropdownMenuItem asChild>
          <Link href="/admin/dashboard">
            <ShieldCheck className="mr-2 h-4 w-4" />
            <span>Admin Dashboard</span>
          </Link>
        </DropdownMenuItem>
      </>
    );

    const renderVendorMenu = () => (
       <DropdownMenuItem asChild>
          <Link href="/vendors/dashboard">
            <LayoutGrid className="mr-2 h-4 w-4" />
            <span>Vendor Dashboard</span>
          </Link>
        </DropdownMenuItem>
    );

    const renderCustomerMenu = () => (
       <>
          <DropdownMenuItem asChild>
              <Link href="/welcome">
                  <UserIcon className="mr-2 h-4 w-4" />
                  <span>My Wedding Profile</span>
              </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
              <div className="grid grid-cols-3 gap-2 p-2">
                  {planningTools.map((tool) => (
                      <Link key={tool.name} href={tool.href}>
                          <div className="flex flex-col items-center justify-center p-2 rounded-md hover:bg-accent text-center">
                              <tool.icon className="w-5 h-5 mb-1" />
                              <span className="text-xs">{tool.name}</span>
                          </div>
                      </Link>
                  ))}
              </div>
          </DropdownMenuGroup>
       </>
    );

    return user ? (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
            <Button
                variant="ghost"
                className="relative h-9 w-9 rounded-full"
            >
                <Avatar className="h-9 w-9">
                <AvatarImage
                    src={user.photoURL ?? ''}
                    alt={user.displayName ?? 'User'}
                />
                <AvatarFallback>
                    {user.displayName?.[0].toUpperCase() || user.email?.[0].toUpperCase()}
                </AvatarFallback>
                </Avatar>
            </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
                <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                    <AvatarImage
                    src={user.photoURL ?? ''}
                    alt={user.displayName ?? 'User'}
                    />
                    <AvatarFallback>
                    {user.displayName?.[0].toUpperCase() || user.email?.[0].toUpperCase()}
                    </AvatarFallback>
                </Avatar>
                <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                    {userData?.brideName ? `${userData.brideName} & ${userData.groomName}` : user.displayName || user.email}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {userRole === 'Admin' ? 'Administrator' : userRole === 'Vendor' ? 'Vendor' : 'Happy Planner'}
                    </p>
                </div>
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {userRole === 'Admin' ? renderAdminMenu() : userRole === 'Vendor' ? renderVendorMenu() : renderCustomerMenu()}
            
            <DropdownMenuSeparator />
                <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                    <DropdownMenuItem asChild>
                    <Link href="/settings/privacy-policy">
                        <Shield className="mr-2 h-4 w-4" />
                        <span>Privacy Policy</span>
                    </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                    <Link href="/settings/customer-support">
                        <LifeBuoy className="mr-2 h-4 w-4" />
                        <span>Customer Support</span>
                    </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                    <Link href="/settings/delete-account">
                        <Trash2 className="mr-2 h-4 w-4 text-red-500" />
                        <span className="text-red-500">Delete Account</span>
                    </Link>
                    </DropdownMenuItem>
                </DropdownMenuSubContent>
                </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
            </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    ) : (
        <Button asChild variant="ghost" className="text-foreground hover:bg-accent">
            <Link href="/login">Login</Link>
        </Button>
    )
}

const DesktopNav = () => (
    <NavigationMenu className="hidden lg:flex">
        <NavigationMenuList>
            <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent text-foreground hover:bg-muted focus:bg-muted data-[state=open]:bg-muted">
                    <Link href="/vendors" className="focus:outline-none">Vendors</Link>
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                    {vendorMenu.map((component) => (
                        <ListItem
                        key={component.title}
                        title={component.title}
                        href={component.href}
                        >
                        {component.description}
                        </ListItem>
                    ))}
                    </ul>
                </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent text-foreground hover:bg-muted focus:bg-muted data-[state=open]:bg-muted">Bride</NavigationMenuTrigger>
                <NavigationMenuContent>
                    <ul className="grid w-[300px] gap-3 p-4 md:w-[400px] lg:w-[450px]">
                    {brideMenu.map((tool) => (
                        <ListItem
                        key={tool.title}
                        title={tool.title}
                        href={tool.href}
                        >
                        {tool.description}
                        </ListItem>
                    ))}
                    </ul>
                </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent text-foreground hover:bg-muted focus:bg-muted data-[state=open]:bg-muted">Groom</NavigationMenuTrigger>
                <NavigationMenuContent>
                    <ul className="grid w-[300px] gap-3 p-4 md:w-[400px] lg:w-[450px]">
                    {groomMenu.map((tool) => (
                        <ListItem
                        key={tool.title}
                        title={tool.title}
                        href={tool.href}
                        >
                        {tool.description}
                        </ListItem>
                    ))}
                    </ul>
                </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent text-foreground hover:bg-muted focus:bg-muted data-[state=open]:bg-muted">Pre-wedding</NavigationMenuTrigger>
                <NavigationMenuContent>
                    <ul className="grid w-[300px] gap-3 p-4 md:w-[400px] lg:w-[450px]">
                    {preweddingMenu.map((tool) => (
                        <ListItem
                        key={tool.title}
                        title={tool.title}
                        href={tool.href}
                        >
                        {tool.description}
                        </ListItem>
                    ))}
                    </ul>
                </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent text-foreground hover:bg-muted focus:bg-muted data-[state=open]:bg-muted">Planning Tools</NavigationMenuTrigger>
                <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {planningTools.map((tool) => (
                        <ListItem
                        key={tool.name}
                        title={tool.name}
                        href={tool.href}
                        icon={tool.icon}
                        >
                        {tool.description}
                        </ListItem>
                    ))}
                    </ul>
                </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/blog" legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Blog
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
        </NavigationMenuList>
    </NavigationMenu>
)

const MobileNav = () => (
    <Sheet>
        <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden text-foreground">
                <Menu />
            </Button>
        </SheetTrigger>
        <SheetContent side="left">
            <div className="flex flex-col space-y-4">
                 <Link href="/" className="flex items-center gap-2 mb-4">
                    <NilavilakkuIcon className="h-6 w-6 text-primary" />
                    <span className="font-bold font-headline text-lg">
                        Ease My Wedding
                    </span>
                </Link>
                <Link href="/vendors" className="font-semibold">All Vendors</Link>
                <div className="space-y-2">
                    <p className="font-semibold">Bride</p>
                    <div className="flex flex-col space-y-2 pl-4">
                    {brideMenu.map((tool) => (
                        <Link key={tool.title} href={tool.href} className="text-sm text-muted-foreground">{tool.title}</Link>
                    ))}
                    </div>
                </div>
                 <div className="space-y-2">
                    <p className="font-semibold">Groom</p>
                    <div className="flex flex-col space-y-2 pl-4">
                    {groomMenu.map((tool) => (
                        <Link key={tool.title} href={tool.href} className="text-sm text-muted-foreground">{tool.title}</Link>
                    ))}
                    </div>
                </div>
                <div className="space-y-2">
                    <p className="font-semibold">Pre-wedding</p>
                    <div className="flex flex-col space-y-2 pl-4">
                    {preweddingMenu.map((tool) => (
                        <Link key={tool.title} href={tool.href} className="text-sm text-muted-foreground">{tool.title}</Link>
                    ))}
                    </div>
                </div>
                 <div className="space-y-2">
                    <p className="font-semibold">Planning Tools</p>
                    <div className="flex flex-col space-y-2 pl-4">
                    {planningTools.map((tool) => (
                        <Link key={tool.name} href={tool.href} className="text-sm text-muted-foreground">{tool.name}</Link>
                    ))}
                    </div>
                </div>
                <Link href="/blog" className="font-semibold">Blog</Link>
            </div>
        </SheetContent>
    </Sheet>
)


export function Header({ setIsLoading }: { setIsLoading: (isLoading: boolean) => void; }) {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();
  const { user } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [user, firestore]
  );
  const { data: userData } = useDoc<UserProfile>(userDocRef);

  const notificationsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    const role = userData?.role;

    if (role === 'Vendor') {
      return query(
        collection(firestore, 'bookingRequests'),
        where('vendorId', '==', user.uid),
        where('vendorNotified', '==', false)
      );
    }
    if (role === 'Customer') {
      return query(
        collection(firestore, 'bookingRequests'),
        where('customerId', '==', user.uid),
        where('customerNotified', '==', false),
        where('status', 'in', ['confirmed', 'rejected'])
      );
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

  const getNotificationText = (notif: BookingRequest): string => {
    if (userData?.role === 'Vendor') {
      return `New booking request from ${notif.customerName} for ${new Date(notif.eventDate).toLocaleDateString()}.`;
    }
    if (userData?.role === 'Customer') {
      return `Your booking for ${notif.vendorName} has been ${notif.status}.`;
    }
    return 'New notification.';
  };


  useEffect(() => {
    setIsLoading(false);
  }, [pathname, setIsLoading]);

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        if (window.scrollY > lastScrollY && window.scrollY > 150) { // if scroll down & past the header
          setShow(false);
        } else { // if scroll up
          setShow(true);
        }
        setLastScrollY(window.scrollY);
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlNavbar);
      return () => {
        window.removeEventListener('scroll', controlNavbar);
      };
    }
  }, [lastScrollY]);


  return (
    <header className={cn("header-container", !show && "header-hidden")}>
        {/* Top Bar */}
        <div className="header-top-bar">
            <div className="container flex h-full items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="#" className="text-primary-foreground hover:opacity-80"><FacebookIcon /></Link>
                    <Link href="#" className="text-primary-foreground hover:opacity-80"><InstagramIcon /></Link>
                    <Link href="#" className="text-primary-foreground hover:opacity-80"><XIcon /></Link>
                </div>
                <p className="text-sm hidden md:block">Your one-stop platform for planning the perfect Kerala wedding.</p>
                <div className="flex items-center gap-4 text-sm">
                    <span>INR <ChevronDown className="inline h-4 w-4" /></span>
                    <span>EN <ChevronDown className="inline h-4 w-4" /></span>
                </div>
            </div>
        </div>

        {/* Main Header */}
        <div className="header-main">
            <div className="container flex h-full items-center gap-4">
                <MobileNav />
                 <Link href="/" className="items-center gap-2 hidden lg:flex">
                    <NilavilakkuIcon className="h-8 w-8 text-primary" />
                    <span className="font-bold font-headline text-2xl">
                        Ease My Wedding
                    </span>
                </Link>
                <div className="flex-grow mx-4">
                    <AutocompleteSearch />
                </div>
                <div className="flex items-center gap-2">
                     <DropdownMenu onOpenChange={(open) => { if (open) handleOpenNotifications(); }}>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="relative flex flex-col items-center justify-center p-2 rounded-md hover:bg-accent h-auto">
                                <Bell className="h-5 w-5"/>
                                {notifications && notifications.length > 0 && (
                                <span className="absolute top-1 right-2 flex h-2 w-2">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </span>
                                )}
                                <span className="text-xs font-medium">Notifications</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-80">
                            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <div className="max-h-96 overflow-y-auto">
                                {notifications && notifications.length > 0 ? notifications.map((notif) => (
                                    <DropdownMenuItem key={notif.id} asChild>
                                        <Link href={userData?.role === 'Vendor' ? '/vendors/dashboard/bookings' : '/my-team'} className="flex items-start gap-3 py-2 px-3">
                                            <div className="mt-1">
                                                <FileText className="w-4 h-4 text-primary" />
                                            </div>
                                            <div className="flex-grow">
                                                <p className="text-sm leading-snug">{getNotificationText(notif)}</p>
                                            </div>
                                        </Link>
                                    </DropdownMenuItem>
                                )) : (
                                    <div className="text-center text-sm text-muted-foreground p-4">
                                        No new notifications
                                    </div>
                                )}
                            </div>
                             <DropdownMenuSeparator />
                             <DropdownMenuItem asChild>
                                <Link href="#" className="justify-center">
                                    <span className="text-sm font-medium">View All Notifications</span>
                                </Link>
                             </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <Link href="/favorites" className="flex flex-col items-center justify-center p-2 rounded-md hover:bg-accent">
                        <Heart className="h-5 w-5"/>
                        <span className="text-xs font-medium">Favorites</span>
                    </Link>
                    <UserMenu />
                </div>
            </div>
        </div>

        {/* Navigation Bar */}
        <div className="header-nav-bar">
            <div className="container flex h-full items-center justify-between">
                <DesktopNav />
                <div className="hidden lg:flex items-center gap-6">
                   <Link href="/faq" className="flex items-center gap-2 text-sm font-medium hover:text-primary">
                        <HelpCircle className="h-5 w-5" />
                        FAQ
                    </Link>
                    <Link href="/settings/customer-support" className="flex items-center gap-2 text-sm font-medium hover:text-primary">
                        <Phone className="h-5 w-5" />
                        Contact Us
                    </Link>
                </div>
            </div>
        </div>
    </header>
  );
}
