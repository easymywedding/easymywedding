'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  ArrowRight,
  ClipboardList,
  LayoutGrid,
  Wallet,
  Users,
  Check,
  Star,
  ShieldCheck,
  MessageCircle,
} from 'lucide-react';
import { vendorCategories } from '@/lib/data';
import { getImageById } from '@/lib/placeholder-images';
import Autoplay from 'embla-carousel-autoplay';
import React, { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { VendorCard } from '@/components/vendor-card';
import { useUser, useFirestore, useDoc, useMemoFirebase, useCollection } from '@/firebase';
import { collection, query, where, doc } from 'firebase/firestore';
import type { UserProfile, Vendor } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { AdDisplay } from '@/components/ads/ad-display';
import { UnifiedSearchPill } from '@/components/layout/unified-search-pill';
import ImageWithFallback from '@/components/image-with-fallback';
import { Badge } from '@/components/ui/badge';

const TrustBar = () => (
  <div className="bg-background py-8 border-y">
    <div className="container flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold font-headline">5,000+</span>
        <span className="text-xs uppercase tracking-widest">Weddings Planned</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold font-headline">1,200+</span>
        <span className="text-xs uppercase tracking-widest">Verified Vendors</span>
      </div>
      <div className="flex flex-col items-center border-x px-8 md:px-16">
        <span className="text-xl font-headline italic">Kerala Times</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold font-headline">4.9/5</span>
        <span className="text-xs uppercase tracking-widest">User Rating</span>
      </div>
    </div>
  </div>
);

export default function Home() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [firestore, user]
  );
  const { data: userData, isLoading: isUserDataLoading } = useDoc<UserProfile>(userDocRef);

  const vendorsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'vendors'), where('status', '==', 'Approved'));
  }, [firestore]);

  const { data: vendors, isLoading: areVendorsLoading } = useCollection<Vendor>(vendorsQuery);
  
  useEffect(() => {
    if (!isUserLoading && user && !isUserDataLoading && userData) {
      if (userData.role === 'Admin') router.replace('/admin/dashboard');
      else if (userData.role === 'Vendor') router.replace('/vendors/dashboard');
    }
  }, [user, userData, isUserLoading, isUserDataLoading, router]);

  const featuredVendors = useMemo(() => vendors?.filter(vendor => vendor.featured) || [], [vendors]);

  if (isUserLoading || isUserDataLoading || areVendorsLoading) {
    return <div className="container py-24"><Skeleton className="h-[70vh] w-full rounded-3xl" /></div>;
  }

  return (
    <div className="pb-20">
      <AdDisplay type="popup" />
      
      {/* High-Impact Video Hero */}
      <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="absolute inset-0 z-0 w-full h-full object-cover"
        >
          <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c355cc99361658c5a89466fdc50970f828c07156&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
        </video>
        <div className="absolute inset-0 z-10 bg-black/40 backdrop-blur-[1px]" />
        
        <div className="relative z-20 container text-center text-white px-4">
          <h1 className="font-headline text-5xl md:text-8xl font-bold mb-6 tracking-tighter leading-tight animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Love, Tradition,<br/>& <span className="text-primary italic">Elegance</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/80 mb-12 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
            Crafting your dream Kerala wedding with the state's most sought-after professionals.
          </p>
          <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
            <UnifiedSearchPill />
          </div>
        </div>
      </section>

      <TrustBar />

      {/* Services Icon Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 text-center">
            {vendorCategories.filter(cat => !cat.hidden).slice(0, 10).map((cat) => (
              <Link key={cat.slug} href={`/vendors/${cat.slug}`} className="group p-8 bg-background rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
                <div className="mb-4 inline-flex p-4 bg-primary/5 rounded-2xl group-hover:bg-primary/10 transition-colors">
                  <cat.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-sm md:text-base">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Featured Vendors */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-4">
            <div className="max-w-xl">
              <h2 className="font-headline text-4xl md:text-6xl font-bold mb-4 tracking-tight">The <span className="italic text-primary">Signature</span> Collection</h2>
              <p className="text-muted-foreground text-lg">Hand-picked professionals who transform ceremonies into masterpieces.</p>
            </div>
            <Button asChild variant="link" size="lg" className="group text-lg">
              <Link href="/vendors">
                Explore All <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredVendors.slice(0, 6).map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        </div>
      </section>

      {/* Bento Box Planning Suite */}
      <section className="py-24 bg-secondary/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl md:text-6xl font-bold mb-4">Your Planning <span className="italic text-primary">Dashboard</span></h2>
            <p className="text-muted-foreground text-lg">Everything you need to orchestrate the perfect day.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-[300px] md:auto-rows-[350px]">
            {/* Invites (Large Square) */}
            <Link href="/website" className="lg:col-span-2 lg:row-span-2 group relative overflow-hidden rounded-[2.5rem] bg-background shadow-xl hover:shadow-2xl transition-all duration-500">
              <ImageWithFallback 
                src={getImageById('planning-tool-website')?.imageUrl || ''} 
                alt="Invites" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-10 left-10 text-white">
                <Badge className="mb-4 bg-primary text-white border-none px-4 py-1">Featured Tool</Badge>
                <h3 className="font-headline text-4xl md:text-5xl font-bold mb-2">Beautiful Digital Invites</h3>
                <p className="text-white/80 max-w-md">Create your custom wedding website and share your love story with guests.</p>
                <div className="mt-6 flex items-center font-bold text-primary group-hover:gap-4 transition-all">
                  Create Yours <ArrowRight className="ml-2 h-5 w-5" />
                </div>
              </div>
            </Link>

            {/* Budget (Rectangle) */}
            <Link href="/budget" className="group relative overflow-hidden rounded-[2.5rem] bg-[#f8f4f0] shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="p-10 flex flex-col h-full justify-between">
                <div className="bg-white/80 backdrop-blur h-16 w-16 rounded-2xl flex items-center justify-center shadow-sm">
                  <Wallet className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-headline text-3xl font-bold mb-2">Budget Manager</h3>
                  <p className="text-muted-foreground text-sm">Real-time expense tracking and vendor payments in one place.</p>
                </div>
              </div>
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Wallet size={120} />
              </div>
            </Link>

            {/* Checklist (Rectangle) */}
            <Link href="/checklist" className="group relative overflow-hidden rounded-[2.5rem] bg-primary shadow-xl hover:shadow-2xl transition-all duration-500 text-white">
              <div className="p-10 flex flex-col h-full justify-between">
                <div className="bg-white/20 backdrop-blur h-16 w-16 rounded-2xl flex items-center justify-center">
                  <LayoutGrid className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-headline text-3xl font-bold mb-2 text-white">Step-by-Step Guide</h3>
                  <p className="text-white/80 text-sm">A personalized roadmap for your 12-month wedding journey.</p>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <LayoutGrid size={120} />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust & FAQ Preview */}
      <section className="py-20">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-8">Why couples <span className="italic text-primary">choose</span> us</h2>
            <div className="space-y-8">
              {[
                { title: "Hand-picked Quality", desc: "Every vendor undergoes a 5-step verification process.", icon: ShieldCheck },
                { title: "Direct Communication", desc: "No middleman. Chat directly with your vendors.", icon: MessageCircle },
                { title: "Fair Pricing", desc: "Transparent pricing without platform commissions.", icon: Wallet }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="shrink-0 h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
            <ImageWithFallback src={getImageById('hero-hindu-wedding')?.imageUrl || ''} alt="Happy Couple" fill className="object-cover" />
            <div className="absolute inset-0 bg-primary/10" />
          </div>
        </div>
      </section>
    </div>
  );
}
