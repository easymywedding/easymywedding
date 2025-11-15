
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm, FormProvider } from 'react-hook-form';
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
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { useEffect, useState } from 'react';
import type { UserProfile, WeddingWebsite, TemplateId } from '@/lib/types';
import { Plus, Trash2, Eye, User, Mail, Lock, Check } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import ImageWithFallback from '@/components/image-with-fallback';
import { getImageById } from '@/lib/placeholder-images';
import { FirebaseError } from 'firebase/app';
import { cn } from '@/lib/utils';


const templates: { id: TemplateId, name: string, description: string }[] = [
    { id: 'classic-romantic', name: 'Classic Romantic', description: 'Elegant and timeless with soft colors and script fonts.' },
    { id: 'modern-minimalist', name: 'Modern Minimalist', description: 'Clean and chic with a neutral palette and bold typography.' },
    { id: 'vibrant-traditional', name: 'Vibrant Traditional', description: 'Colorful and festive, inspired by Kerala\'s rich culture.' },
    { id: 'elegant-beige', name: 'Elegant Beige', description: 'A clean, modern, and warm design with a minimalist feel.' },
];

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
  templateId: z.enum(['classic-romantic', 'modern-minimalist', 'vibrant-traditional', 'elegant-beige']),
});

type WebsiteFormValues = z.infer<typeof websiteFormSchema>;

const signUpSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z
      .string()
      .min(6, { message: 'Password must be at least 6 characters.' }),
});

const WebsiteBuilder = () => {
  const { toast } = useToast();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const [websiteData, setWebsiteData] = useState<WeddingWebsite | null>(null);
  const [isDataLoading, setIsDataLoading] = useState(true);

  const form = useForm<WebsiteFormValues>({
    resolver: zodResolver(websiteFormSchema),
    defaultValues: {
      slug: '',
      title: '',
      welcomeMessage: '',
      ourStory: '',
      events: [{ title: 'Wedding Ceremony', date: '', time: '', location: '' }],
      templateId: 'elegant-beige',
    },
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'events',
  });

  const slug = form.watch('slug');
  const isSlugSaved = websiteData?.slug === slug && !!slug;

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) {
          setIsDataLoading(false);
          return;
      };
      
      const userDocRef = doc(firestore, 'users', user.uid);
      const userDocSnap = await getDoc(userDocRef);
      let existingWebsite: WeddingWebsite | null = null;

      if (userDocSnap.exists()) {
          const userData = userDocSnap.data() as UserProfile;
          if (!form.getValues().title && (userData.brideName || userData.groomName)) {
            form.setValue('title', `${userData.brideName || 'Our'} & ${userData.groomName || 'My'} Wedding`);
          }
          if (userData.websiteSlug) {
            const websiteDocRef = doc(firestore, 'weddingWebsites', userData.websiteSlug);
            const websiteDocSnap = await getDoc(websiteDocRef);
            if (websiteDocSnap.exists()) {
              existingWebsite = websiteDocSnap.data() as WeddingWebsite;
            }
          }
      }

      if (existingWebsite) {
        setWebsiteData(existingWebsite);
        form.reset(existingWebsite);
      }
      setIsDataLoading(false);
    };

    fetchUserData();
  }, [user, firestore, form]);


  const onSubmit = async (values: WebsiteFormValues) => {
    if (!user) {
      toast({ variant: 'destructive', title: 'Error', description: 'You must be logged in.' });
      return;
    }
    try {
      const websiteDocRef = doc(firestore, 'weddingWebsites', values.slug);
      const docSnap = await getDoc(websiteDocRef);

      if (docSnap.exists() && docSnap.data().userId !== user.uid) {
        form.setError('slug', {
          type: 'manual',
          message: 'This URL is already taken. Please choose another one.',
        });
        toast({ variant: 'destructive', title: 'URL Taken', description: 'This URL is already in use.' });
        return;
      }
      
      const dataToSave: WeddingWebsite = {
        ...values,
        userId: user.uid,
      };

      await setDoc(websiteDocRef, dataToSave, { merge: true });
      
      const userDocRef = doc(firestore, 'users', user.uid);
      await setDoc(userDocRef, { websiteSlug: values.slug }, { merge: true });

      setWebsiteData(dataToSave);
      toast({ title: 'Website Saved!', description: 'Your wedding website has been updated.' });
    } catch (error) {
      console.error('Error saving website data:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not save your website data.' });
    }
  };
  
  if (isUserLoading || isDataLoading) {
    return <div className="container py-12 md:py-16"><Skeleton className="h-96 w-full" /></div>;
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
              <h2 className="text-2xl font-semibold font-headline mb-6">Choose Your Template</h2>
              <FormField
                control={form.control}
                name="templateId"
                render={({ field }) => (
                  <FormItem className="space-y-4">
                    <FormControl>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {templates.map((template) => (
                                <Card 
                                    key={template.id}
                                    onClick={() => field.onChange(template.id)}
                                    className={cn(
                                        'cursor-pointer transition-all',
                                        field.value === template.id ? 'border-primary ring-2 ring-primary' : 'border-border'
                                    )}
                                >
                                    <CardContent className="p-4">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-semibold">{template.name}</h3>
                                            {field.value === template.id && <Check className="h-5 w-5 text-primary" />}
                                        </div>
                                        <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
          </div>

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
};

const WebsiteLandingPage = () => {
    const { toast } = useToast();
    const router = useRouter();
    const firestore = useFirestore();
    const form = useForm<z.infer<typeof signUpSchema>>({
        resolver: zodResolver(signUpSchema),
        defaultValues: { email: '', password: '' },
    });

    const onSignUpSubmit = async (data: z.infer<typeof signUpSchema>) => {
        const auth = getAuth();
        try {
          const userCredential = await createUserWithEmailAndPassword(
            auth,
            data.email,
            data.password
          );
          const user = userCredential.user;

          await setDoc(doc(firestore, "users", user.uid), {
            id: user.uid,
            email: user.email,
            role: 'Customer',
          });

          toast({
            title: 'Account Created!',
            description: "You're now logged in and can create your website.",
          });
          // The useUser hook will update and re-render to show the builder
        } catch (error) {
            let errorMessage = 'An unexpected error occurred.';
            if (error instanceof FirebaseError) {
                switch (error.code) {
                  case 'auth/email-already-in-use':
                    errorMessage = 'This email is already registered. Please log in.';
                    break;
                  case 'auth/invalid-email':
                    errorMessage = 'The email address is not valid.';
                    break;
                  case 'auth/weak-password':
                    errorMessage = 'The password is too weak.';
                    break;
                  default:
                    errorMessage = error.message;
                }
            }
            toast({
                variant: 'destructive',
                title: 'Sign-up Failed',
                description: errorMessage,
            });
        }
    }

    return (
        <div className="relative overflow-hidden pattern-bg">
          <div className="absolute inset-0 bg-primary/90 clip-path-checklist-bg"></div>
          <div className="relative container grid lg:grid-cols-2 gap-12 min-h-[80vh] items-center py-16 md:py-24">
            {/* Left Side: Form */}
            <div className="text-background space-y-6">
              <h1 className="font-headline text-4xl md:text-6xl font-bold">
                Create your free wedding website
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/80 max-w-lg">
                Share your story, event details, and photos with a beautiful website for your guests. No coding required.
              </p>
    
              <Card className="bg-background/90 text-foreground backdrop-blur-sm p-6 md:p-8 !mt-10">
                <h3 className="text-lg font-semibold mb-4 text-center">GET STARTED FOR FREE:</h3>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSignUpSubmit)} className="space-y-4">
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <FormControl>
                                <Input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                className="pl-9"
                                {...field}
                                />
                            </FormControl>
                            </div>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Set a Password</FormLabel>
                            <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <FormControl>
                                <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                className="pl-9"
                                {...field}
                                />
                            </FormControl>
                            </div>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <Button type="submit" size="lg" className="w-full mt-2">
                        Create Your Website
                    </Button>
                    </form>
                </Form>
    
                <p className="text-center text-sm text-muted-foreground mt-6">
                  Already have an account?{' '}
                  <Link
                    href="/login?redirect=/website"
                    className="font-semibold text-primary hover:underline"
                  >
                    Log in
                  </Link>
                </p>
              </Card>
            </div>
    
            {/* Right Side: Visual Preview */}
            <div className="relative hidden lg:flex justify-center items-center h-full">
              <ImageWithFallback 
                src={getImageById('planning-tool-website')?.imageUrl || ''}
                alt="Preview of a beautiful wedding website"
                width={500}
                height={700}
                className="rounded-xl shadow-2xl object-cover object-top"
                data-ai-hint={getImageById('planning-tool-website')?.imageHint}
              />
            </div>
          </div>
        </div>
      );
}

export default function WebsitePage() {
    const { user, isUserLoading } = useUser();
  
    if (isUserLoading) {
      return (
        <div className="container py-12 md:py-16">
          <div className="space-y-8">
            <Skeleton className="h-10 w-1/3" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-2/3" />
            </div>
          </div>
        </div>
      );
    }
  
    if (user) {
      return <WebsiteBuilder />;
    }
  
    return <WebsiteLandingPage />;
  }
