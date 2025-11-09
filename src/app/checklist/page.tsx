'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Check, User, Mail, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { getImageById } from '@/lib/placeholder-images';

const checklistPreviewItems = [
  {
    text: 'Create initial guest list using our guest list tool',
    date: 'The Big Picture (12-18 Months Out)',
    imageIds: ['gallery-photographer-7'],
  },
  {
    text: 'Create your wedding website using our designer tool',
    date: 'Getting Started (9-12 Months Out)',
    imageIds: ['planning-tool-website', 'avatar-5'],
    completed: true,
  },
  {
    text: 'Download the Ease My Wedding App',
    date: 'The Details (6-9 Months Out)',
    imageIds: ['gallery-card-3'],
  },
   {
    text: 'Book your wedding photographer',
    date: 'Getting Started (9-12 Months Out)',
    imageIds: ['vendor-photographer-1', 'vendor-photographer-2'],
  },
];

export default function ChecklistLandingPage() {
  return (
    <div className="relative overflow-hidden pattern-bg">
      <div className="absolute inset-0 bg-primary/90 clip-path-checklist-bg"></div>
      <div className="relative container grid lg:grid-cols-2 gap-12 min-h-[80vh] items-center py-16 md:py-24">
        {/* Left Side: Form */}
        <div className="text-background space-y-6">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">
            Your wedding checklist
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-lg">
            Keep your wedding plans under control with our free, customisable
            checklist. Manage your tasks anytime and anywhere.
          </p>

          <Card className="bg-background/90 text-foreground backdrop-blur-sm p-6 md:p-8 !mt-10">
            <h3 className="text-lg font-semibold mb-4">GET STARTED:</h3>
            <form className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name and surname</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="name" placeholder="Anjali & Rohan" className="pl-9" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="pl-9"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" size="lg" className="w-full mt-2">
                  Start planning
                </Button>
              </div>
            </form>
            <p className="text-center text-sm text-muted-foreground mt-6">
              Already have an account?{' '}
              <Link
                href="/login"
                className="font-semibold text-primary hover:underline"
              >
                Log in
              </Link>
            </p>
          </Card>
        </div>

        {/* Right Side: Visual Preview */}
        <div className="relative hidden lg:flex justify-center items-center h-full">
            <div className="relative w-[450px] h-auto bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-8 space-y-6">
                {checklistPreviewItems.map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                        <div className={`mt-1 flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center border-2 ${item.completed ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300'}`}>
                            {item.completed && <Check className="h-4 w-4" />}
                        </div>
                        <div className='flex-grow'>
                            <p className="font-medium text-foreground">{item.text}</p>
                            <p className="text-sm text-muted-foreground">{item.date}</p>
                        </div>
                        <div className="flex -space-x-2">
                            {item.imageIds.map(id => {
                                const img = getImageById(id);
                                return img ? <Image key={id} src={img.imageUrl} alt={img.description} data-ai-hint={img.imageHint} width={32} height={32} className="h-8 w-8 rounded-full border-2 border-white object-cover" /> : null
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
