import Link from 'next/link';
import { NilavilakkuIcon } from '@/components/icons/nilavilakku-icon';
import { FacebookIcon, InstagramIcon, PinterestIcon, XIcon, AppStoreIcon, GooglePlayIcon } from '@/components/icons/social-icons';

export function Footer() {
  return (
    <footer className="bg-card border-t text-card-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-1">
             <Link href="/" className="flex items-center gap-2 mb-4">
              <NilavilakkuIcon className="h-8 w-8 text-primary" />
              <span className="font-bold font-headline text-xl">
                Ease My Wedding
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your one-stop platform for planning the perfect Kerala wedding.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="/careers" className="text-muted-foreground hover:text-primary">Careers</Link></li>
              <li><Link href="/settings/customer-support" className="text-muted-foreground hover:text-primary">Contact Us</Link></li>
              <li><Link href="/settings/customer-support" className="text-muted-foreground hover:text-primary">Your suggestion to us</Link></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold">For Couples</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/wedding-tips" className="text-muted-foreground hover:text-primary">Planning Tools</Link></li>
              <li><Link href="/vendors" className="text-muted-foreground hover:text-primary">Find Vendors</Link></li>
              <li><Link href="/wedding-tips" className="text-muted-foreground hover:text-primary">Ideas & Advice</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-primary">FAQs</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">For Vendors</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/register" className="text-muted-foreground hover:text-primary">Register your Business</Link></li>
              <li><Link href="/vendor-login" className="text-muted-foreground hover:text-primary">Vendor Login</Link></li>
              <li><Link href="/advertising" className="text-muted-foreground hover:text-primary">Advertising</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/terms" className="text-muted-foreground hover:text-primary">Terms & Conditions</Link></li>
              <li><Link href="/settings/privacy-policy" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className='space-y-4'>
                <h4 className="font-semibold">Follow us on</h4>
                <div className='flex space-x-4'>
                     <Link href="#" className="text-muted-foreground hover:text-primary"><FacebookIcon className="h-6 w-6" /></Link>
                     <Link href="#" className="text-muted-foreground hover:text-primary"><InstagramIcon className="h-6 w-6" /></Link>
                     <Link href="#" className="text-muted-foreground hover:text-primary"><XIcon className="h-6 w-6" /></Link>
                     <Link href="#" className="text-muted-foreground hover:text-primary"><PinterestIcon className="h-6 w-6" /></Link>
                </div>
            </div>
            <div className='space-y-4 col-span-1 md:col-span-2'>
                <h4 className="font-semibold">Download the app</h4>
                <div className='flex space-x-4'>
                    <Link href="#"><AppStoreIcon className="h-10" /></Link>
                    <Link href="#"><GooglePlayIcon className="h-10" /></Link>
                </div>
            </div>
        </div>
        
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Ease My Wedding. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
