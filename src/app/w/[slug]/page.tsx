
'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useFirestore } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';
import type { WeddingWebsite } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { MapPin } from 'lucide-react';
import ImageWithFallback from '@/components/image-with-fallback';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { getImageById } from '@/lib/placeholder-images';

const templateStyles = {
  'classic-romantic': {
    bg: 'bg-[#FDF2F8]',
    container: 'bg-white',
    primaryText: 'text-pink-600',
    headlineFont: 'font-headline',
    bodyFont: 'font-body',
  },
  'modern-minimalist': {
    bg: 'bg-gray-100',
    container: 'bg-white',
    primaryText: 'text-gray-800',
    headlineFont: 'font-sans',
    bodyFont: 'font-sans',
  },
  'vibrant-traditional': {
    bg: 'bg-yellow-50',
    container: 'bg-white',
    primaryText: 'text-red-700',
    headlineFont: 'font-serif',
    bodyFont: 'font-serif',
  },
  'elegant-beige': {
    bg: 'bg-[--background]',
    container: 'bg-transparent',
    primaryText: 'text-[--foreground]',
    secondaryText: 'text-[--muted-foreground]',
    headlineFont: 'font-headline',
    bodyFont: 'font-body',
    button: 'bg-[--secondary] hover:bg-[--secondary]/90 text-[--secondary-foreground]',
  }
};

const Countdown = ({ date }: { date: string }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    if (!date) return;
    const interval = setInterval(() => {
      const now = new Date();
      const target = new Date(date);
      const difference = target.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [date]);

  return (
    <div className="flex gap-4 sm:gap-8 justify-center">
        {Object.entries(timeLeft).map(([unit, value]) => (
            <div key={unit} className="text-center">
                <p className="text-4xl sm:text-5xl font-light">{value}</p>
                <p className="text-xs uppercase tracking-widest">{unit}</p>
            </div>
        ))}
    </div>
  )
};

export default function PublicWebsitePage() {
  const params = useParams();
  const slug = params.slug as string;
  const firestore = useFirestore();

  const [websiteData, setWebsiteData] = useState<WeddingWebsite | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug || !firestore) return;

    const fetchWebsiteData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const websiteDocRef = doc(firestore, 'weddingWebsites', slug);
        const docSnap = await getDoc(websiteDocRef);

        if (docSnap.exists()) {
          setWebsiteData(docSnap.data() as WeddingWebsite);
        } else {
          setWebsiteData(null);
        }
      } catch (err) {
        console.error('Error fetching website data:', err);
        setError('Could not load website data.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchWebsiteData();
  }, [slug, firestore]);

  if (isLoading) {
    return (
      <div className="container py-12 md:py-16">
        <div className="max-w-4xl mx-auto space-y-8">
          <Skeleton className="h-16 w-3/4 mx-auto" />
          <Skeleton className="h-8 w-1/2 mx-auto" />
          <div className="space-y-4 pt-8">
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !websiteData) {
    return (
      <div className="container py-12 md:py-24 text-center">
        <h1 className="font-headline text-4xl font-bold">
          Website Not Found
        </h1>
        <p className="mt-4 text-muted-foreground">
          The wedding website you are looking for does not exist or has been moved.
        </p>
      </div>
    );
  }

  const { title, welcomeMessage, ourStory, events, templateId } = websiteData;
  const styles = templateStyles[templateId] || templateStyles['classic-romantic'];

  if (templateId === 'elegant-beige') {
    const heroImage = getImageById('elegant-beige-hero');
    const storyImage = getImageById('elegant-beige-story');
    const mapImage = getImageById('elegant-beige-map');

    return (
      <div className={cn('min-h-screen template-elegant-beige', styles.bg, styles.bodyFont)}>
        <div className="max-w-5xl mx-auto p-4 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-10">
                <div className={cn("text-center md:text-left", styles.primaryText)}>
                    <h1 className={cn("text-6xl lg:text-8xl", styles.headlineFont)}>
                        {title.replace('&', '\nand')}
                    </h1>
                    <p className="mt-4 text-sm uppercase tracking-[0.2em]">Are getting married</p>
                    {events && events.length > 0 && (
                        <div className="mt-8">
                            <Countdown date={events[0].date} />
                        </div>
                    )}
                    <Button className={cn("mt-8", styles.button)}>RSVP</Button>
                </div>
                <div className="relative aspect-[3/4]">
                    {heroImage && (
                        <ImageWithFallback src={heroImage.imageUrl} alt={heroImage.description} data-ai-hint={heroImage.imageHint} fill className="object-cover rounded-lg" />
                    )}
                </div>
            </div>

            <div className="my-16 sm:my-24 grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className={styles.primaryText}>
                    <h2 className={cn("text-3xl", styles.headlineFont)}>Save the date</h2>
                    {events && events.length > 0 && (
                         <p className="mt-2 text-lg uppercase tracking-wider">{new Date(events[0].date).toLocaleDateString('en-US', {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</p>
                    )}
                    <p className={cn("mt-4", styles.secondaryText)}>{welcomeMessage}</p>
                </div>
                 <div className={styles.primaryText}>
                    <h2 className={cn("text-3xl", styles.headlineFont)}>Wedding Venue</h2>
                    {events && events.length > 0 && (
                        <p className={cn("mt-2 text-lg", styles.secondaryText)}>{events[0].location}</p>
                    )}
                    {mapImage && (
                        <div className="mt-4 relative aspect-[2/1] rounded-lg overflow-hidden">
                             <ImageWithFallback src={mapImage.imageUrl} alt={mapImage.description} data-ai-hint={mapImage.imageHint} fill className="object-cover" />
                        </div>
                    )}
                </div>
            </div>

            <div className="my-16 sm:my-24 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                 <div className={cn("order-2 md:order-1", styles.primaryText)}>
                    <h2 className={cn("text-3xl", styles.headlineFont)}>Our Story</h2>
                    <p className={cn("mt-4 whitespace-pre-line leading-relaxed", styles.secondaryText)}>
                        {ourStory}
                    </p>
                </div>
                <div className="order-1 md:order-2 relative aspect-[4/3]">
                    {storyImage && (
                         <ImageWithFallback src={storyImage.imageUrl} alt={storyImage.description} data-ai-hint={storyImage.imageHint} fill className="object-cover rounded-lg" />
                    )}
                </div>
            </div>
        </div>
      </div>
    );
  }

  // Fallback for other templates
  const storyImage = getImageById('planning-tool-real-weddings');
  return (
    <div className={cn('min-h-screen', styles.bg, styles.bodyFont)}>
      <div className="container py-12 md:py-20">
        <div
          className={cn(
            'max-w-4xl mx-auto p-8 md:p-12 rounded-xl shadow-lg',
            styles.container
          )}
        >
          <header className="text-center border-b pb-8">
            <p className="text-lg text-muted-foreground">
              Welcome to the wedding of
            </p>
            <h1
              className={cn(
                'text-5xl md:text-7xl font-bold mt-2',
                styles.headlineFont,
                styles.primaryText
              )}
            >
              {title}
            </h1>
            <p className="mt-6 text-xl max-w-2xl mx-auto text-muted-foreground">
              {welcomeMessage}
            </p>
          </header>

          <main className="mt-10 space-y-12">
            <section>
              <h2
                className={cn(
                  'text-3xl font-semibold text-center mb-6',
                  styles.headlineFont
                )}
              >
                Our Story
              </h2>
              {storyImage && (
                <div className="relative aspect-[16/9] rounded-lg overflow-hidden mb-6">
                    <ImageWithFallback
                        src={storyImage.imageUrl} 
                        alt={storyImage.description} 
                        data-ai-hint={storyImage.imageHint}
                        fill 
                        className="object-cover" 
                    />
                </div>
              )}
              <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                {ourStory}
              </p>
            </section>

            {events && events.length > 0 && (
              <section>
                <h2
                  className={cn(
                    'text-3xl font-semibold text-center mb-8',
                    styles.headlineFont
                  )}
                >
                  The Events
                </h2>
                <div className="space-y-8">
                  {events.map((event, index) => (
                    <div
                      key={index}
                      className="p-6 border rounded-lg bg-secondary/50"
                    >
                      <h3
                        className={cn(
                          'text-2xl font-semibold',
                          styles.headlineFont,
                          styles.primaryText
                        )}
                      >
                        {event.title}
                      </h3>
                      <div className="mt-4 space-y-3 text-muted-foreground">
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5" />
                          <span>
                            {new Date(event.date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              timeZone: 'UTC'
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5" />
                          <span>
                            {new Date(
                              `1970-01-01T${event.time}`
                            ).toLocaleTimeString('en-US', {
                              hour: 'numeric',
                              minute: '2-digit',
                              hour12: true,
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
