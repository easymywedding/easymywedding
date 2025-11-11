'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { NilavilakkuIcon } from '@/components/icons/nilavilakku-icon';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import {
  Search,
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
import { vendorMenu, planningTools } from '@/lib/data';
import React from 'react';
import { useUser } from '@/firebase';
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
import { HeartHandshake } from '../icons/heart-handshake-icon';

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

export function Header() {
  const { user, isUserLoading } = useUser();

  const handleLogout = async () => {
    const auth = getAuth();
    await signOut(auth);
  };

  const planningToolsWithMyTeam = [
    ...planningTools.slice(0, 3),
    { name: 'My Team', href: '/my-team', icon: HeartHandshake, description: 'View your selected vendor team.' },
    ...planningTools.slice(3)
  ];
  
  const userPlanningTools = [
    { name: 'Checklist', href: '/checklist', icon: LayoutGrid, description: 'Stay on track with our ultimate checklist.' },
    { name: 'Guests', href: '/guests', icon: Users, description: 'Manage your guest list and RSVPs.' },
    { name: 'Budget', href: '/budget', icon: Wallet, description: 'Keep your wedding expenses in check.' },
    { name: 'My Team', href: '/my-team', icon: HeartHandshake, description: 'View your selected vendor team.' },
    { name: 'Favorites', href: '/favorites', icon: BookOpen, description: 'Manage your shortlisted vendors.' },
    { name: 'Website', href: '#', icon: Globe, description: 'Create your free wedding website.' },
  ];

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
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/">
                  Home
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>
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
              <NavigationMenuTrigger>Planning Tools</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  {planningToolsWithMyTeam.map((tool) => (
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
               <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/favorites">
                  Favorites
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex flex-1 items-center justify-end gap-2">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="pl-9 w-40 md:w-64"
            />
          </div>
          {isUserLoading ? (
            <div className="h-8 w-16 bg-muted rounded-md animate-pulse" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full"
                >
                  <Avatar className="h-8 w-8">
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
                        {user.displayName || user.email}
                        </p>
                        <p className="text-xs leading-none text-muted-foreground">
                        your perfect choice
                        </p>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                 <DropdownMenuItem asChild>
                    <Link href="/welcome">
                        <UserIcon className="mr-2 h-4 w-4" />
                        <span>My Wedding Profile</span>
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <div className="grid grid-cols-3 gap-2 p-2">
                        {userPlanningTools.map((tool) => (
                            <Link key={tool.name} href={tool.href}>
                                <div className="flex flex-col items-center justify-center p-2 rounded-md hover:bg-accent text-center">
                                    <tool.icon className="w-5 h-5 mb-1" />
                                    <span className="text-xs">{tool.name}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </DropdownMenuGroup>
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
            <Button asChild>
              <Link href="/login">Login</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
