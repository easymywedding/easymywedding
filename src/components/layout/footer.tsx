
import Link from 'next/link';
import { NilavilakkuIcon } from '@/components/icons/nilavilakku-icon';
import { FacebookIcon, InstagramIcon, PinterestIcon, XIcon, AppStoreIcon, GooglePlayIcon } from '@/components/icons/social-icons';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { ArrowRight, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {/* About Column */}
          <div className="col-span-2 lg:col-span-2 pr-8">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <NilavilakkuIcon className="h-8 w-8 text-primary" />
              <span className="font-bold font-headline text-xl text-foreground">
                Ease My Wedding
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your one-stop platform for planning the perfect Kerala wedding.
            </p>
            <div className='mt-8 space-y-4'>
                <h4 className="font-semibold text-foreground">Follow us on</h4>
                <div className='flex space-x-4'>
                     <Link href="#" className="text-muted-foreground hover:text-foreground"><FacebookIcon className="h-6 w-6" /></Link>
                     <Link href="#" className="text-muted-foreground hover:text-foreground"><InstagramIcon className="h-6 w-6" /></Link>
                     <Link href="#" className="text-muted-foreground hover:text-foreground"><XIcon className="h-6 w-6" /></Link>
                     <Link href="#" className="text-muted-foreground hover:text-foreground"><PinterestIcon className="h-6 w-6" /></Link>
                </div>
            </div>
          </div>
          
          {/* Links Columns */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
              <li><Link href="/careers" className="hover:text-primary">Careers</Link></li>
              <li><Link href="/settings/customer-support" className="hover:text-primary">Contact Us</Link></li>
              <li><Link href="/settings/customer-support" className="hover:text-primary">Your suggestion</Link></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">For Couples</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/wedding-tips" className="hover:text-primary">Planning Tools</Link></li>
              <li><Link href="/vendors" className="hover:text-primary">Find Vendors</Link></li>
              <li><Link href="/wedding-tips" className="hover:text-primary">Ideas & Advice</Link></li>
              <li><Link href="/faq" className="hover:text-primary">FAQs</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">For Vendors</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/register" className="hover:text-primary">Register Business</Link></li>
              <li><Link href="/vendor-login" className="hover:text-primary">Vendor Login</Link></li>
              <li><Link href="/advertising" className="hover:text-primary">Advertising</Link></li>
            </ul>
          </div>
          
          {/* Newsletter Column */}
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <h4 className="font-semibold text-foreground">Sign up to our newsletter</h4>
            <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Enter email" className="bg-background border-input text-foreground placeholder:text-muted-foreground pl-10 h-11" />
                <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 text-foreground hover:bg-muted">
                    <ArrowRight />
                </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-8">
            <div className='space-y-4'>
                <h4 className="font-semibold text-foreground">Download the app</h4>
                <div className='flex space-x-4'>
                    <Link href="#"><AppStoreIcon className="h-10" /></Link>
                    <Link href="#"><GooglePlayIcon className="h-10" /></Link>
                </div>
            </div>
            <div className="text-sm text-center md:text-right text-muted-foreground">
                <p>&copy; {new Date().getFullYear()} Ease My Wedding. All rights reserved.</p>
                 <div className="mt-2 space-x-4">
                    <Link href="/terms" className="hover:text-primary">Terms & Conditions</Link>
                    <span>&bull;</span>
                    <Link href="/settings/privacy-policy" className="hover:text-primary">Privacy Policy</Link>
                </div>
            </div>
        </div>
      </div>
    </footer>
  );
}
