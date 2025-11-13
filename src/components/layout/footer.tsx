import Link from 'next/link';
import { NilavilakkuIcon } from '@/components/icons/nilavilakku-icon';
import { FacebookIcon, InstagramIcon, PinterestIcon, XIcon, AppStoreIcon, GooglePlayIcon } from '@/components/icons/social-icons';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { ArrowRight, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-foreground text-background/70">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {/* About Column */}
          <div className="col-span-2 lg:col-span-2 pr-8">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <NilavilakkuIcon className="h-8 w-8 text-primary" />
              <span className="font-bold font-headline text-xl text-background">
                Ease My Wedding
              </span>
            </Link>
            <p className="text-sm">
              Your one-stop platform for planning the perfect Kerala wedding.
            </p>
            <div className='mt-8 space-y-4'>
                <h4 className="font-semibold text-background">Follow us on</h4>
                <div className='flex space-x-4'>
                     <Link href="#" className="text-background/70 hover:text-background"><FacebookIcon className="h-6 w-6" /></Link>
                     <Link href="#" className="text-background/70 hover:text-background"><InstagramIcon className="h-6 w-6" /></Link>
                     <Link href="#" className="text-background/70 hover:text-background"><XIcon className="h-6 w-6" /></Link>
                     <Link href="#" className="text-background/70 hover:text-background"><PinterestIcon className="h-6 w-6" /></Link>
                </div>
            </div>
          </div>
          
          {/* Links Columns */}
          <div className="space-y-4">
            <h4 className="font-semibold text-background">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-background">About Us</Link></li>
              <li><Link href="/careers" className="hover:text-background">Careers</Link></li>
              <li><Link href="/settings/customer-support" className="hover:text-background">Contact Us</Link></li>
              <li><Link href="/settings/customer-support" className="hover:text-background">Your suggestion</Link></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-background">For Couples</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/wedding-tips" className="hover:text-background">Planning Tools</Link></li>
              <li><Link href="/vendors" className="hover:text-background">Find Vendors</Link></li>
              <li><Link href="/wedding-tips" className="hover:text-background">Ideas & Advice</Link></li>
              <li><Link href="/faq" className="hover:text-background">FAQs</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-background">For Vendors</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/register" className="hover:text-background">Register Business</Link></li>
              <li><Link href="/vendor-login" className="hover:text-background">Vendor Login</Link></li>
              <li><Link href="/advertising" className="hover:text-background">Advertising</Link></li>
            </ul>
          </div>
          
          {/* Newsletter Column */}
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <h4 className="font-semibold text-background">Sign up to our newsletter</h4>
            <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Enter email" className="bg-background/10 border-border text-background placeholder:text-background/50 pl-10 h-11" />
                <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 text-background hover:bg-background/20">
                    <ArrowRight />
                </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/20 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className='space-y-4'>
                <h4 className="font-semibold text-background">Download the app</h4>
                <div className='flex space-x-4'>
                    <Link href="#"><AppStoreIcon className="h-10" /></Link>
                    <Link href="#"><GooglePlayIcon className="h-10" /></Link>
                </div>
            </div>
            <div className="text-sm text-center md:text-right">
                <p>&copy; {new Date().getFullYear()} Ease My Wedding. All rights reserved.</p>
                 <div className="mt-2 space-x-4">
                    <Link href="/terms" className="hover:text-background">Terms & Conditions</Link>
                    <span>&bull;</span>
                    <Link href="/settings/privacy-policy" className="hover:text-background">Privacy Policy</Link>
                </div>
            </div>
        </div>
      </div>
    </footer>
  );
}
