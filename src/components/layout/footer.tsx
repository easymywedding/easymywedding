import Link from 'next/link';
import { NilavilakkuIcon } from '@/components/icons/nilavilakku-icon';
import { FacebookIcon, InstagramIcon, PinterestIcon, XIcon, AppStoreIcon, GooglePlayIcon } from '@/components/icons/social-icons';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { ArrowRight, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {/* About Column */}
          <div className="col-span-2 lg:col-span-2 pr-8">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <NilavilakkuIcon className="h-8 w-8 text-primary" />
              <span className="font-bold font-headline text-xl text-white">
                Ease My Wedding
              </span>
            </Link>
            <p className="text-sm text-gray-400">
              Your one-stop platform for planning the perfect Kerala wedding.
            </p>
            <div className='mt-8 space-y-4'>
                <h4 className="font-semibold text-white">Follow us on</h4>
                <div className='flex space-x-4'>
                     <Link href="#" className="text-gray-400 hover:text-white"><FacebookIcon className="h-6 w-6" /></Link>
                     <Link href="#" className="text-gray-400 hover:text-white"><InstagramIcon className="h-6 w-6" /></Link>
                     <Link href="#" className="text-gray-400 hover:text-white"><XIcon className="h-6 w-6" /></Link>
                     <Link href="#" className="text-gray-400 hover:text-white"><PinterestIcon className="h-6 w-6" /></Link>
                </div>
            </div>
          </div>
          
          {/* Links Columns */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link href="/careers" className="text-gray-400 hover:text-white">Careers</Link></li>
              <li><Link href="/settings/customer-support" className="text-gray-400 hover:text-white">Contact Us</Link></li>
              <li><Link href="/settings/customer-support" className="text-gray-400 hover:text-white">Your suggestion</Link></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-white">For Couples</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/wedding-tips" className="text-gray-400 hover:text-white">Planning Tools</Link></li>
              <li><Link href="/vendors" className="text-gray-400 hover:text-white">Find Vendors</Link></li>
              <li><Link href="/wedding-tips" className="text-gray-400 hover:text-white">Ideas & Advice</Link></li>
              <li><Link href="/faq" className="text-gray-400 hover:text-white">FAQs</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white">For Vendors</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/register" className="text-gray-400 hover:text-white">Register Business</Link></li>
              <li><Link href="/vendor-login" className="text-gray-400 hover:text-white">Vendor Login</Link></li>
              <li><Link href="/advertising" className="text-gray-400 hover:text-white">Advertising</Link></li>
            </ul>
          </div>
          
          {/* Newsletter Column */}
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <h4 className="font-semibold text-white">Sign up to our newsletter</h4>
            <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input placeholder="Enter email" className="bg-gray-700 border-gray-600 text-white pl-10 h-11" />
                <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9">
                    <ArrowRight />
                </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className='space-y-4'>
                <h4 className="font-semibold text-white">Download the app</h4>
                <div className='flex space-x-4'>
                    <Link href="#"><AppStoreIcon className="h-10" /></Link>
                    <Link href="#"><GooglePlayIcon className="h-10" /></Link>
                </div>
            </div>
            <div className="text-sm text-gray-400 text-center md:text-right">
                <p>&copy; {new Date().getFullYear()} Ease My Wedding. All rights reserved.</p>
                 <div className="mt-2 space-x-4">
                    <Link href="/terms" className="text-gray-400 hover:text-white">Terms & Conditions</Link>
                    <span>&bull;</span>
                    <Link href="/settings/privacy-policy" className="text-gray-400 hover:text-white">Privacy Policy</Link>
                </div>
            </div>
        </div>
      </div>
    </footer>
  );
}
