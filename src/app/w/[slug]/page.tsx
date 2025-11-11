'use client';

import { useParams, notFound } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useFirestore } from '@/firebase';
import {
  collection,
  query,
  where,
  getDocs,
  QuerySnapshot,
  DocumentData,
} from 'firebase/firestore';
import type { UserProfile } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Calendar, Clock, MapPin } from 'lucide-react';
import Image from 'next/image';

export default function PublicWebsitePage() {
  const params = useParams();
  const slug = params.slug as string;
  const firestore = useFirestore();

  const [websiteData, setWebsiteData] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug || !firestore) return;

    const fetchWebsiteData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const usersRef = collection(firestore, 'users');
        const q = query(usersRef, where('weddingWebsite.slug', '==', slug));
        const querySnapshot: QuerySnapshot<DocumentData> = await getDocs(q);

        if (querySnapshot.empty) {
          setWebsiteData(null);
        } else {
          // Assuming slug is unique, so we take the first doc
          const userDoc = querySnapshot.docs[0];
          setWebsiteData(userDoc.data() as UserProfile);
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

  if (!websiteData || !websiteData.weddingWebsite) {
    return (
        <div className="container py-12 md:py-24 text-center">
            <h1 className="font-headline text-4xl font-bold">Website Not Found</h1>
            <p className="mt-4 text-muted-foreground">The wedding website you are looking for does not exist or has been moved.</p>
        </div>
    )
  }

  const { weddingWebsite } = websiteData;
  const { title, welcomeMessage, ourStory, events } = weddingWebsite;

  return (
    <div className="bg-secondary/30">
        <div className="container py-12 md:py-20">
            <div className="max-w-4xl mx-auto bg-background p-8 md:p-12 rounded-xl shadow-lg">
                <header className="text-center border-b pb-8">
                    <p className="text-lg text-muted-foreground">Welcome to the wedding of</p>
                    <h1 className="font-headline text-5xl md:text-7xl font-bold mt-2 text-primary">
                        {title}
                    </h1>
                    <p className="mt-6 text-xl max-w-2xl mx-auto text-muted-foreground">
                        {welcomeMessage}
                    </p>
                </header>

                <main className="mt-10 space-y-12">
                    <section>
                        <h2 className="font-headline text-3xl font-semibold text-center mb-6">Our Story</h2>
                        <div className="relative aspect-[16/9] rounded-lg overflow-hidden mb-6">
                            <Image src="/images/our-story.jpg" alt="Our Story" fill className="object-cover" />
                        </div>
                        <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                            {ourStory}
                        </p>
                    </section>
                    
                    {events && events.length > 0 && (
                        <section>
                            <h2 className="font-headline text-3xl font-semibold text-center mb-8">The Events</h2>
                            <div className="space-y-8">
                                {events.map((event, index) => (
                                    <div key={index} className="p-6 border rounded-lg bg-secondary/50">
                                        <h3 className="text-2xl font-semibold font-headline text-primary">{event.title}</h3>
                                        <div className="mt-4 space-y-3 text-muted-foreground">
                                            <div className="flex items-center gap-3">
                                                <Calendar className="h-5 w-5"/>
                                                <span>{new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</span>
                                            </div>
                                             <div className="flex items-center gap-3">
                                                <Clock className="h-5 w-5"/>
                                                <span>{new Date(`1970-01-01T${'\'\''}${event.time}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}</span>
                                            </div>
                                             <div className="flex items-center gap-3">
                                                <MapPin className="h-5 w-5"/>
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
