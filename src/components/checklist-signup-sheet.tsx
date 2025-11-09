'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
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
import { useToast } from '@/hooks/use-toast';
import {
  getAuth,
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { FirebaseError } from 'firebase/app';
import { useRouter } from 'next/navigation';
import { PartyPopper } from 'lucide-react';

interface ChecklistSignupSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const step1Schema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
});

const step2Schema = z.object({
  password: z
    .string()
    .min(6, { message: 'PIN must be at least 6 characters.' }),
});

type Step1Values = z.infer<typeof step1Schema>;
type Step2Values = z.infer<typeof step2Schema>;

export function ChecklistSignupSheet({
  open,
  onOpenChange,
}: ChecklistSignupSheetProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<Partial<Step1Values & Step2Values>>(
    {}
  );
  const { toast } = useToast();
  const router = useRouter();

  const step1Form = useForm<Step1Values>({
    resolver: zodResolver(step1Schema),
    defaultValues: { name: '', email: '' },
  });

  const step2Form = useForm<Step2Values>({
    resolver: zodResolver(step2Schema),
    defaultValues: { password: '' },
  });

  const handleStep1Submit = (values: Step1Values) => {
    setFormData((prev) => ({ ...prev, ...values }));
    setStep(2);
  };

  const handleStep2Submit = async (values: Step2Values) => {
    setIsSubmitting(true);
    const finalData = { ...formData, ...values } as Required<
      Step1Values & Step2Values
    >;

    try {
      const auth = getAuth();
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        finalData.email,
        finalData.password
      );

      if (auth.currentUser) {
        await updateProfile(auth.currentUser, {
          displayName: finalData.name,
        });
      }
      
      setStep(3); // Move to success step
    } catch (error) {
      handleAuthError(error);
      setIsSubmitting(false);
    }
  };

  const handleAuthError = (error: any) => {
    console.error(error);
    let errorMessage = 'An unexpected error occurred.';
    if (error instanceof FirebaseError) {
      switch (error.code) {
        case 'auth/email-already-in-use':
          errorMessage = 'This email is already registered. Please log in.';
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
      title: 'Sign Up Failed',
      description: errorMessage,
    });
  };

  const handleClose = () => {
    onOpenChange(false);
    // Reset state after a short delay to allow the sheet to close
    setTimeout(() => {
        setStep(1);
        step1Form.reset();
        step2Form.reset();
        setFormData({});
        setIsSubmitting(false);
    }, 300);
  }

  const handleFinish = () => {
    handleClose();
    router.push('/favorites'); // Or a new checklist page if created
  }

  return (
    <Sheet open={open} onOpenChange={handleClose}>
      <SheetContent className="w-[400px] sm:w-[540px]">
        {step === 1 && (
          <>
            <SheetHeader>
              <SheetTitle>Unlock Your Wedding Checklist</SheetTitle>
              <SheetDescription>
                First, let's get to know you. Create an account to save your
                progress.
              </SheetDescription>
            </SheetHeader>
            <div className="py-8">
              <Form {...step1Form}>
                <form
                  onSubmit={step1Form.handleSubmit(handleStep1Submit)}
                  className="space-y-6"
                >
                  <FormField
                    control={step1Form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Anjali Nair" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={step1Form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="you@example.com"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full">
                    Get Started Planning
                  </Button>
                </form>
              </Form>
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <SheetHeader>
              <SheetTitle>Almost there!</SheetTitle>
              <SheetDescription>
                Set a secure password to protect your account.
              </SheetDescription>
            </SheetHeader>
            <div className="py-8">
              <Form {...step2Form}>
                <form
                  onSubmit={step2Form.handleSubmit(handleStep2Submit)}
                  className="space-y-6"
                >
                  <FormField
                    control={step2Form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Create a Password</FormLabel>
                        <FormControl>
                          <Input
                            type="password"
                            placeholder="••••••••"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Finishing Up...' : 'Finish Sign Up'}
                  </Button>
                  <Button
                    variant="link"
                    className="w-full"
                    onClick={() => setStep(1)}
                  >
                    Go Back
                  </Button>
                </form>
              </Form>
            </div>
          </>
        )}
         {step === 3 && (
           <div className="h-full flex flex-col items-center justify-center text-center">
              <PartyPopper className="w-24 h-24 text-green-500 mb-6" />
              <SheetTitle className="text-3xl font-bold">You're All Set!</SheetTitle>
              <SheetDescription className="mt-2 text-lg">
                Welcome, {formData.name}! Your account has been created.
              </SheetDescription>
              <Button onClick={handleFinish} className="mt-8 w-full">
                Let's Start Planning!
              </Button>
           </div>
         )}
      </SheetContent>
    </Sheet>
  );
}
