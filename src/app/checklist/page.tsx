'use client';

import { useUser, useFirestore } from '@/firebase';
import { useRouter } from 'next/navigation';
import { Checklist } from '@/components/checklist';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Check, User, Mail, Lock } from 'lucide-react';
import ImageWithFallback from '@/components/image-with-fallback';
import Link from 'next/link';
import { getImageById } from '@/lib/placeholder-images';
import { useState } from 'react';
import { useForm, FormProvider, useFormContext } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { FirebaseError } from 'firebase/app';
import { Skeleton } from '@/components/ui/skeleton';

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

const stepOneSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
});

const stepTwoSchema = z
  .object({
    password: z
      .string()
      .min(6, { message: 'Password must be at least 6 characters.' }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

const Step1 = () => {
  const { control } = useFormContext();
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <FormField
        control={control}
        name="name"
        render={({ field }) => (
          <FormItem>
            <Label htmlFor="name">Name and surname</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <FormControl>
                <Input
                  id="name"
                  placeholder="Anjali & Rohan"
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
        control={control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <Label htmlFor="email">Email</Label>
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
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" className="w-full mt-2">
          Start planning
        </Button>
      </div>
    </div>
  );
};

const Step2 = () => {
  const { control } = useFormContext();
  return (
    <div className="space-y-4">
      <FormField
        control={control}
        name="password"
        render={({ field }) => (
          <FormItem>
            <Label htmlFor="password">Set a Password</Label>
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
      <FormField
        control={control}
        name="confirmPassword"
        render={({ field }) => (
          <FormItem>
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <FormControl>
                <Input
                  id="confirmPassword"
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
        Create Account & Finish
      </Button>
    </div>
  );
};

const ChecklistLandingPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const { toast } = useToast();
  const router = useRouter();
  const firestore = useFirestore();

  const step1Form = useForm<z.infer<typeof stepOneSchema>>({
    resolver: zodResolver(stepOneSchema),
    defaultValues: { name: '', email: '' },
  });

  const step2Form = useForm<z.infer<typeof stepTwoSchema>>({
    resolver: zodResolver(stepTwoSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const onStep1Submit = (data: z.infer<typeof stepOneSchema>) => {
    setFormData(data);
    setStep(2);
  };

  const onStep2Submit = async (data: z.infer<typeof stepTwoSchema>) => {
    const completeData = { ...formData, ...data } as z.infer<
      typeof stepOneSchema
    > &
      z.infer<typeof stepTwoSchema>;
    const auth = getAuth();
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        completeData.email,
        completeData.password
      );
      const user = userCredential.user;

      await setDoc(doc(firestore, "users", user.uid), {
        id: user.uid,
        email: user.email,
        role: 'Customer',
      });

      toast({
        title: 'Welcome aboard!',
        description:
          "You are now logged in. Let's get started with a few details.",
      });
      router.push('/welcome');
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
  };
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
            {step === 1 ? (
              <Form {...step1Form}>
                <form onSubmit={step1Form.handleSubmit(onStep1Submit)}>
                  <Step1 />
                </form>
              </Form>
            ) : (
              <Form {...step2Form}>
                <form onSubmit={step2Form.handleSubmit(onStep2Submit)}>
                  <Step2 />
                </form>
              </Form>
            )}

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
                <div
                  className={`mt-1 flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center border-2 ${
                    item.completed
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'border-gray-300'
                  }`}
                >
                  {item.completed && <Check className="h-4 w-4" />}
                </div>
                <div className="flex-grow">
                  <p className="font-medium text-foreground">{item.text}</p>
                  <p className="text-sm text-muted-foreground">{item.date}</p>
                </div>
                <div className="flex -space-x-2">
                  {item.imageIds.map((id) => {
                    const img = getImageById(id);
                    return img ? (
                      <ImageWithFallback
                        key={id}
                        src={img.imageUrl}
                        alt={img.description}
                        data-ai-hint={img.imageHint}
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-full border-2 border-white object-cover"
                      />
                    ) : null;
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function ChecklistPage() {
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
    return <Checklist />;
  }

  return <ChecklistLandingPage />;
}
