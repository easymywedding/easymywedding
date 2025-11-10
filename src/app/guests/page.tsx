'use client';

import { useState, useEffect, useMemo } from 'react';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import type { UserProfile, Guest } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus } from 'lucide-react';
import { GuestStats } from '@/components/guests/guest-stats';
import { GuestListTable } from '@/components/guests/guest-list-table';

export default function GuestsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [user, firestore]
  );
  const { data: userData, isLoading: isUserDataLoading } =
    useDoc<UserProfile>(userDocRef);

  const [guests, setGuests] = useState<Guest[]>([]);

  useEffect(() => {
    if (userData?.guests) {
      setGuests(userData.guests);
    }
  }, [userData]);

  const handleUpdateGuests = async (newGuests: Guest[]) => {
    if (!userDocRef) return;
    setGuests(newGuests);
    await setDoc(userDocRef, { guests: newGuests }, { merge: true });
  };
  
  const stats = useMemo(() => {
    const total = guests.length;
    const sent = guests.filter(g => g.status === 'Sent' || g.status === 'Attending' || g.status === 'Declined').length;
    const attending = guests.filter(g => g.status === 'Attending').length;
    const pending = total - sent;
    return { total, sent, attending, pending };
  }, [guests]);


  if (isUserLoading || isUserDataLoading) {
    return (
        <div className="container py-12 md:py-16">
            <Skeleton className="h-10 w-1/3 mb-8" />
            <div className="grid gap-4 md:grid-cols-4 mb-8">
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
            </div>
            <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
        </div>
    )
  }

  if (!user) {
    router.push('/login?redirect=/guests');
    return null;
  }

  return (
    <div className="container py-12 md:py-16">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold">
            Guest List
          </h1>
          <p className="mt-2 text-muted-foreground">
            Manage your wedding guests and track invitations.
          </p>
        </div>
      </div>
      
      <GuestStats stats={stats} />

      <div className="mt-8">
        <GuestListTable data={guests} onDataChange={handleUpdateGuests} />
      </div>
    </div>
  );
}
