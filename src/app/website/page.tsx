'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useEffect } from 'react';
import type { UserProfile } from '@/lib/types';
import { Plus, Trash2, Eye } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';

const eventSchema = z.object({
  title: z.string().min(2, 'Title is required.'),
  date: z.string().min(1, 'Date is required.'),
  time: z.string().min(1, 'Time is required.'),
  location: z.string().min(2, 'Location is required.'),
});

const websiteFormSchema = z.object({
  slug: z.string().min(3, 'URL slug must be at least 3 characters.').regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens.'),
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  welcomeMessage: z.string().min(10, 'Welcome message must be at least 10 characters.'),
  ourStory: z.string().min(20, 'Your story must be at least 20 characters.'),
  events: z.array(eventSchema).optional(),
});

type WebsiteFormValues = z.infer<typeof websiteFormSchema>;

export default function WebsiteBuilderPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => (user ? doc(firestore, 'users', user.uid) : null), [user, firestore]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc<UserProfile>(userDocRef);

  const form = useForm<WebsiteFormValues>({
    resolver: zodResolver(websiteFormSchema),
    defaultValues: {
      slug: '',
      title: '',
      welcomeMessage: '',
      ourStory: '',
      events: [{ title: 'Wedding Ceremony', date: '', time: '', location: '' }],
    },
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'events',
  });

  const slug = form.watch('slug');
  const isSlugSaved = userData?.weddingWebsite?.slug === slug && !!slug;

  useEffect(() => {
    if (userData?.weddingWebsite) {
      form.reset(userData.weddingWebsite);
    } else if (userData) {
      // Pre-fill with user's name if available
      form.setValue('title', `${userData.brideName || 'Our'} & ${userData.groomName || 'My'} Wedding`);
    }
  }, [userData, form]);

  const onSubmit = async (values: WebsiteFormValues) => {
    if (!userDocRef) {
      toast({ variant: 'destructive', title: 'Error', description: 'You must be logged in.' });
      return;
    }
    try {
      await setDoc(userDocRef, { weddingWebsite: values }, { merge: true });
      toast({ title: 'Website Saved!', description: 'Your wedding website has been updated.' });
    } catch (error) {
      console.error('Error saving website data:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not save your website data.' });
    }
  };

  if (isUserLoading || isUserDataLoading) {
    return <div className="container py-12 md:py-16"><Skeleton className="h-96 w-full" /></div>;
  }

  if (!user) {
    router.push('/login?redirect=/website');
    return null;
  }

  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 text-center">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">
                Your Wedding Website
            </h1>
            <p className="text-muted-foreground mt-3">
                Create a beautiful website to share your story and event details with your guests.
            </p>
        </div>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
            <div className="p-8 border rounded-lg">
                <h2 className="text-2xl font-semibold font-headline mb-6">Basic Details</h2>
                <div className="space-y-6">
                <FormField
                    control={form.control}
                    name="slug"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Your Website URL</FormLabel>
                        <div className="flex items-center">
                            <span className="text-sm text-muted-foreground bg-muted px-3 py-2 rounded-l-md border border-r-0">
                                easemywedding.com/w/
                            </span>
                            <FormControl>
                                <Input placeholder="your-names" className="rounded-l-none" {...field} />
                            </FormControl>
                        </div>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Website Title</FormLabel>
                        <FormControl>
                        <Input placeholder="Anjali & Rohan's Wedding" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="welcomeMessage"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Welcome Message</FormLabel>
                        <FormControl>
                        <Textarea placeholder="We can't wait to celebrate with you! Find all the details here." {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="ourStory"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Our Story</FormLabel>
                        <FormControl>
                        <Textarea rows={5} placeholder="Share a little bit about your journey together..." {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                </div>
            </div>

            <div className="p-8 border rounded-lg">
                <h2 className="text-2xl font-semibold font-headline mb-6">Wedding Events</h2>
                <div className="space-y-8">
                    {fields.map((field, index) => (
                        <div key={field.id} className="p-6 border rounded-md relative space-y-4">
                            <FormField
                                control={form.control}
                                name={`events.${index}.title`}
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Event Title</FormLabel>
                                        <FormControl><Input placeholder="e.g., Sangeet, Wedding Ceremony" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name={`events.${index}.date`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Date</FormLabel>
                                            <FormControl><Input type="date" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name={`events.${index}.time`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Time</FormLabel>
                                            <FormControl><Input type="time" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                             </div>
                             <FormField
                                control={form.control}
                                name={`events.${index}.location`}
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Location / Address</FormLabel>
                                        <FormControl><Textarea placeholder="Venue Name and Address" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            {fields.length > 1 && (
                                <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2 text-destructive" onClick={() => remove(index)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            )}
                        </div>
                    ))}
                    <Button type="button" variant="outline" onClick={() => append({ title: '', date: '', time: '', location: '' })}>
                        <Plus className="mr-2 h-4 w-4" /> Add Another Event
                    </Button>
                </div>
            </div>

            <div className="flex justify-end items-center gap-4">
               <Button asChild variant="outline" disabled={!isSlugSaved}>
                    <Link href={`/w/${slug}`} target="_blank">
                        <Eye className="mr-2 h-4 w-4" /> View My Website
                    </Link>
                </Button>
              <Button type="submit" size="lg">Save My Website</Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
