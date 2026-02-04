
'use client';

import { useState, useEffect } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Advertisement, AdType } from '@/lib/types';
import { Dialog, DialogContent, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import ImageWithFallback from '../image-with-fallback';

interface AdDisplayProps {
  type: AdType;
  category?: string;
  className?: string;
}

export function AdDisplay({ type, category, className }: AdDisplayProps) {
  const firestore = useFirestore();
  const [isDismissed, setIsMoreDismissed] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const adsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    let q = query(collection(firestore, 'advertisements'), where('active', '==', true), where('type', '==', type));
    
    if (type === 'vendor_page' && category) {
        q = query(q, where('targetCategory', '==', category));
    }
    
    return q;
  }, [firestore, type, category]);

  const { data: ads, isLoading } = useCollection<Advertisement>(adsQuery);

  const activeAd = ads?.[0]; // Show the first active ad matching criteria

  useEffect(() => {
    if (type === 'popup' && activeAd) {
      const hasSeenPopup = sessionStorage.getItem(`ad_popup_${activeAd.id}`);
      if (!hasSeenPopup) {
        setShowPopup(true);
      }
    }
  }, [activeAd, type]);

  const handleClosePopup = () => {
    if (activeAd) {
      sessionStorage.setItem(`ad_popup_${activeAd.id}`, 'true');
    }
    setShowPopup(false);
  };

  if (isLoading || !activeAd || isDismissed) return null;

  const renderMedia = (ad: Advertisement, isPopup = false) => {
    if (ad.mediaType === 'video') {
      return (
        <video 
          src={ad.mediaUrl} 
          autoPlay 
          muted 
          loop 
          playsInline 
          className={cn("w-full h-full object-cover", isPopup ? "max-h-[80vh]" : "rounded-lg")}
        />
      );
    }
    return (
      <div className={cn("relative w-full h-full", isPopup ? "aspect-auto max-h-[80vh]" : "aspect-square")}>
        <ImageWithFallback 
          src={ad.mediaUrl} 
          alt="Advertisement" 
          fill 
          className={cn("object-cover", !isPopup && "rounded-lg")} 
        />
      </div>
    );
  };

  if (type === 'popup') {
    return (
      <Dialog open={showPopup} onOpenChange={handleClosePopup}>
        <DialogContent className="sm:max-w-3xl p-0 overflow-hidden bg-transparent border-none shadow-none">
          <div className="relative">
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute top-2 right-2 z-50 text-white bg-black/20 hover:bg-black/40 rounded-full"
              onClick={handleClosePopup}
            >
              <X className="h-6 w-6" />
            </Button>
            {renderMedia(activeAd, true)}
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  // Floating small ads for bottom right
  return (
    <div className={cn("fixed bottom-24 right-6 z-40 w-48 sm:w-64 bg-card rounded-lg shadow-2xl border p-1 group animate-in fade-in slide-in-from-bottom-4 duration-500", className)}>
      <Button 
        variant="ghost" 
        size="icon" 
        className="absolute -top-3 -right-3 h-7 w-7 rounded-full bg-destructive text-destructive-foreground shadow-md hover:bg-destructive/90 z-50"
        onClick={() => setIsMoreDismissed(true)}
      >
        <X className="h-4 w-4" />
      </Button>
      <div className="relative rounded-lg overflow-hidden border">
        {renderMedia(activeAd)}
      </div>
    </div>
  );
}
