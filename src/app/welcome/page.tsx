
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
import { useUser, useFirestore } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import Image from 'next/image';
import { getImageById } from '@/lib/placeholder-images';
import { vendorCategories } from '@/lib/data';
import { X, Check, User, Mail } from 'lucide-react';

const welcomeFormSchema = z.object({
  brideName: z.string().optional(),
  groomName: z.string().optional(),
  phone: z.string().optional(),
  guestCount: z.coerce.number().optional(),
  budget: z.coerce.number().optional(),
  city: z.string().optional(),
  neededVendors: z.array(z.string()).optional(),
});

type WelcomeFormValues = z.infer<typeof welcomeFormSchema>;


const checklistPreviewItems = [
  {
    text: 'Create initial guest list using our guest list tool',
    date: 'Initial Steps (12-18 Months Out)',
    imageIds: ['gallery-photographer-7'],
  },
  {
    text: 'Create your wedding website using our designer tool',
    date: 'Core Planning (9-12 Months Out)',
    imageIds: ['planning-tool-website', 'avatar-5'],
    completed: true,
  },
  {
    text: 'Download the Ease My Wedding App',
    date: 'Final Touches (6-9 Months Out)',
    imageIds: ['gallery-card-3'],
  },
   {
    text: 'Book your wedding photographer',
    date: 'Core Planning (9-12 Months Out)',
    imageIds: ['vendor-photographer-1', 'vendor-photographer-2'],
  },
];


export default function WelcomePage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const form = useForm<WelcomeFormValues>({
    resolver: zodResolver(welcomeFormSchema),
    defaultValues: {
      neededVendors: [],
    },
  });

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
      await setDoc(
        userDocRef,
        {
          brideName: values.brideName,
          groomName: values.groomName,
          phone: values.phone,
          guestCount: values.guestCount,
          budget: values.budget,
          city: values.city,
          neededVendors: values.neededVendors,
        },
        { merge: true }
      );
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

  if (isUserLoading) {
    return <div>Loading...</div>; // Or a proper loading skeleton
  }

  if (!user && !isUserLoading) {
    router.push('/login');
    return null;
  }
  
  const handleSkip = () => {
    router.push('/');
  }

  return (
    <div className="w-full min-h-screen bg-muted/40 p-4 flex items-center justify-center">
      <div className="relative w-full max-w-6xl mx-auto rounded-xl overflow-hidden shadow-2xl bg-card">
         <Button variant="ghost" size="icon" className="absolute top-4 right-4 z-30" onClick={handleSkip}>
            <X className="h-5 w-5" />
            <span className="sr-only">Skip and go to homepage</span>
        </Button>
        <div className="grid lg:grid-cols-2 h-full">
          {/* Left Decorative Panel */}
          <div className="relative hidden lg:flex flex-col justify-center h-full p-12 bg-gradient-to-br from-primary/20 to-secondary/20">
              <div className="relative z-20 text-foreground mb-12">
                <h1 className="font-headline text-5xl font-bold text-white shadow-lg">One last step!</h1>
                <p className="mt-4 text-lg text-white/90 shadow-md">
                  Add your wedding details for easy, enjoyable planning.
                </p>
              </div>
              <div className="relative w-full h-auto bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-8 space-y-6">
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

          {/* Right Form Panel */}
          <div className="flex flex-col p-8 md:p-12 h-[90vh]">
            <div className="flex-shrink-0">
                <h2 className="font-headline text-3xl font-bold">
                    About You & Your Wedding
                </h2>
                <p className="text-muted-foreground mt-2 mb-8">
                    Tell us a bit about your plans to get personalized recommendations.
                </p>
            </div>
            <div className="flex-grow overflow-y-auto pr-4 -mr-4">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                                <Input type="tel" placeholder="Your contact number" {...field} />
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
                                    <Input type="number" placeholder="e.g., 300" {...field} />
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
                                    <Input type="number" placeholder="e.g., 2000000" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                            <FormField
                            control={form.control}
                            name="city"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>City / Town</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., Malappuram" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium">Which wedding vendors do you still need?</h3>
                        <FormField
                            control={form.control}
                            name="neededVendors"
                            render={() => (
                                <FormItem>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {vendorCategories.filter(cat => !cat.hidden).map((item) => (
                                        <FormField
                                        key={item.slug}
                                        control={form.control}
                                        name="neededVendors"
                                        render={({ field }) => {
                                            return (
                                            <FormItem
                                                key={item.slug}
                                                className="flex flex-row items-start space-x-3 space-y-0"
                                            >
                                                <FormControl>
                                                <Checkbox
                                                    checked={field.value?.includes(item.slug)}
                                                    onCheckedChange={(checked) => {
                                                    return checked
                                                        ? field.onChange([...(field.value || []), item.slug])
                                                        : field.onChange(
                                                            field.value?.filter(
                                                            (value) => value !== item.slug
                                                            )
                                                        )
                                                    }}
                                                />
                                                </FormControl>
                                                <FormLabel className="text-sm font-normal">
                                                {item.name}
                                                </FormLabel>
                                            </FormItem>
                                            )
                                        }}
                                        />
                                    ))}
                                </div>
                                </FormItem>
                            )}
                        />
                    </div>

                    <div className="flex justify-end gap-4 pt-4 flex-shrink-0">
                        <Button type="submit">Save & Continue</Button>
                    </div>
                    </form>
                </Form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
