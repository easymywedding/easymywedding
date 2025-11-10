
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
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
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import Image from 'next/image';
import { getImageById } from '@/lib/placeholder-images';
import { vendorCategories } from '@/lib/data';
import { CalendarIcon, X } from 'lucide-react';
import HomePage from '@/app/page';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useEffect } from 'react';
import type { UserProfile } from '@/lib/types';

const welcomeFormSchema = z.object({
  brideName: z.string().optional(),
  groomName: z.string().optional(),
  weddingDate: z.date().optional(),
  phone: z.string().optional(),
  guestCount: z.coerce.number().optional(),
  budget: z.coerce.number().optional(),
  city: z.string().optional(),
  neededVendors: z.array(z.string()).optional(),
});

type WelcomeFormValues = z.infer<typeof welcomeFormSchema>;

export default function WelcomePage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const decorativeImage = getImageById('welcome-couple-holding-hands');
  
  const userDocRef = useMemoFirebase(() => (user ? doc(firestore, 'users', user.uid) : null), [user, firestore]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc<UserProfile>(userDocRef);

  const form = useForm<WelcomeFormValues>({
    resolver: zodResolver(welcomeFormSchema),
    defaultValues: {
      neededVendors: [],
    },
  });

  useEffect(() => {
    if (userData) {
      form.reset({
        ...userData,
        weddingDate: userData.weddingDate ? new Date(userData.weddingDate) : undefined,
      });
    }
  }, [userData, form]);


  const onSubmit = async (values: WelcomeFormValues) => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'You must be logged in to save your details.',
      });
      return;
    }

    try {
      const userDocRef = doc(firestore, 'users', user.uid);
      const dataToSave: any = {
        ...values,
        weddingDate: values.weddingDate
          ? values.weddingDate.toISOString()
          : null,
        guestCount: values.guestCount || null,
        budget: values.budget || null,
      };
      await setDoc(userDocRef, dataToSave, { merge: true });
      toast({
        title: 'Details Saved!',
        description: 'Your wedding profile has been updated.',
      });
      router.push('/');
    } catch (error) {
      console.error('Error saving user details:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh!',
        description: 'There was a problem saving your details.',
      });
    }
  };

  if (isUserLoading || isUserDataLoading) {
    return <div>Loading...</div>; // Or a proper loading skeleton
  }

  if (!user && !isUserLoading) {
    router.push('/login');
    return null;
  }

  const handleSkip = () => {
    router.push('/');
  };

  return (
    <>
      <div className="fixed inset-0 z-0 h-screen w-screen overflow-hidden">
        <div className="h-full w-full blur-sm scale-105">
            <div className="h-full w-full overflow-hidden pointer-events-none">
                <HomePage />
            </div>
        </div>
      </div>
      <div className="fixed inset-0 z-10 bg-background/60 backdrop-blur-sm" />

      <div className="fixed inset-0 z-20 flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-6xl mx-auto rounded-xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 bg-card max-h-[85vh]">
          {/* Left Decorative Panel */}
          <div className="relative hidden lg:block">
            {decorativeImage && (
              <Image
                src={decorativeImage.imageUrl}
                alt={decorativeImage.description}
                data-ai-hint={decorativeImage.imageHint}
                fill
                className="object-cover"
              />
            )}
            <div className="absolute inset-0 bg-primary/80 flex flex-col justify-center p-12">
              <div className="text-primary-foreground">
                <h1 className="font-headline text-5xl xl:text-6xl font-bold leading-tight">
                  One last step!
                </h1>
                <p className="mt-4 text-lg xl:text-xl max-w-md text-primary-foreground/80">
                  Tell us about your wedding to get personalized
                  recommendations and make planning a breeze.
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="relative flex flex-col text-card-foreground overflow-hidden h-full max-h-[85vh]">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10"
              onClick={handleSkip}
            >
              <X className="h-5 w-5" />
              <span className="sr-only">Skip and go to homepage</span>
            </Button>
            <div className="flex-grow overflow-y-auto p-8 md:p-12">
              <div className="max-w-lg mx-auto">
                <h2 className="font-headline text-3xl font-bold">
                  About You & Your Wedding
                </h2>
                <p className="text-muted-foreground mt-2 mb-8">
                  This will help us tailor your experience.
                </p>

                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="brideName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Bride's Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Bride's Name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="groomName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Groom's Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Groom's Name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="weddingDate"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Wedding Date</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={'outline'}
                                  className={cn(
                                    'w-full pl-3 text-left font-normal',
                                    !field.value && 'text-muted-foreground'
                                  )}
                                >
                                  {field.value ? (
                                    format(field.value, 'PPP')
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                  date < new Date() || date < new Date('1900-01-01')
                                }
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />


                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input
                              type="tel"
                              placeholder="Your contact number"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="space-y-2">
                      <h3 className="text-lg font-medium">Wedding Details</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="guestCount"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Number of Guests</FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  placeholder="e.g., 300"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="budget"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Estimated Budget (₹)</FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  placeholder="e.g., 2000000"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="city"
                          render={({ field }) => (
                            <FormItem className="md:col-span-2">
                              <FormLabel>City / Town</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="e.g., Malappuram"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">
                        Which wedding vendors do you still need?
                      </h3>
                      <FormField
                        control={form.control}
                        name="neededVendors"
                        render={() => (
                          <FormItem>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                              {vendorCategories
                                .filter((cat) => !cat.hidden)
                                .map((item) => (
                                  <FormField
                                    key={item.slug}
                                    control={form.control}
                                    name="neededVendors"
                                    render={({ field }) => {
                                      return (
                                        <FormItem
                                          key={item.slug}
                                          className="flex flex-row items-center space-x-3 space-y-0"
                                        >
                                          <FormControl>
                                            <Checkbox
                                              checked={field.value?.includes(
                                                item.slug
                                              )}
                                              onCheckedChange={(checked) => {
                                                return checked
                                                  ? field.onChange([
                                                      ...(field.value || []),
                                                      item.slug,
                                                    ])
                                                  : field.onChange(
                                                      field.value?.filter(
                                                        (value) =>
                                                          value !== item.slug
                                                      )
                                                    );
                                              }}
                                            />
                                          </FormControl>
                                          <FormLabel className="text-sm font-normal">
                                            {item.name}
                                          </FormLabel>
                                        </FormItem>
                                      );
                                    }}
                                  />
                                ))}
                            </div>
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="flex justify-end pt-4">
                      <Button type="submit">Save & Continue</Button>
                    </div>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
