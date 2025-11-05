'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useForm as usePhoneForm } from 'react-hook-form';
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
import { useToast } from '@/hooks/use-toast';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
} from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { FirebaseError } from 'firebase/app';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const emailFormSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters.' }),
});

const phoneFormSchema = z.object({
  phone: z
    .string()
    .min(10, { message: 'Please enter a valid 10-digit phone number.' }),
});

const otpFormSchema = z.object({
  otp: z.string().min(6, { message: 'Please enter the 6-digit OTP.' }),
});

export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [confirmationResult, setConfirmationResult] =
    useState<ConfirmationResult | null>(null);
  const [showOtpForm, setShowOtpForm] = useState(false);

  const auth = getAuth();

  useEffect(() => {
    // This check is to prevent crashing on server-side rendering or if window is not available
    if (typeof window !== 'undefined' && !(window as any).recaptchaVerifier) {
      (window as any).recaptchaVerifier = new RecaptchaVerifier(
        auth,
        'recaptcha-container',
        {
          size: 'invisible',
          callback: (response: any) => {
            // reCAPTCHA solved, allow signInWithPhoneNumber.
          },
        }
      );
    }
  }, [auth]);

  const emailForm = useForm<z.infer<typeof emailFormSchema>>({
    resolver: zodResolver(emailFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const phoneForm = usePhoneForm<z.infer<typeof phoneFormSchema>>({
    resolver: zodResolver(phoneFormSchema),
    defaultValues: {
      phone: '',
    },
  });

  const otpForm = useForm<z.infer<typeof otpFormSchema>>({
    resolver: zodResolver(otpFormSchema),
    defaultValues: {
      otp: '',
    },
  });

  async function onEmailSubmit(values: z.infer<typeof emailFormSchema>) {
    setIsSubmitting(true);
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(
          auth,
          values.email,
          values.password
        );
        toast({
          title: 'Account Created!',
          description: "You've been successfully signed up. Please log in.",
        });
        setIsSignUp(false); // Switch to login view
        emailForm.reset();
      } else {
        await signInWithEmailAndPassword(auth, values.email, values.password);
        router.push('/');
        toast({
          title: 'Logged In!',
          description: 'Welcome back!',
        });
      }
    } catch (error) {
      handleAuthError(error);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function onPhoneSubmit(values: z.infer<typeof phoneFormSchema>) {
    setIsSubmitting(true);
    try {
      const appVerifier = (window as any).recaptchaVerifier;
      // Make sure to include the country code
      const phoneNumber = `+91${values.phone}`;
      const confirmation = await signInWithPhoneNumber(
        auth,
        phoneNumber,
        appVerifier
      );
      setConfirmationResult(confirmation);
      setShowOtpForm(true);
      toast({
        title: 'OTP Sent!',
        description: `An OTP has been sent to ${phoneNumber}.`,
      });
    } catch (error) {
      handleAuthError(error);
      // Reset reCAPTCHA if it fails, e.g., due to invalid phone number
      if ((window as any).recaptchaVerifier) {
        (window as any).recaptchaVerifier.render().then((widgetId: any) => {
          // @ts-ignore
          window.grecaptcha.reset(widgetId);
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  async function onOtpSubmit(values: z.infer<typeof otpFormSchema>) {
    if (!confirmationResult) return;
    setIsSubmitting(true);
    try {
      await confirmationResult.confirm(values.otp);
      router.push('/');
      toast({
        title: 'Logged In!',
        description: 'You have been successfully signed in.',
      });
    } catch (error) {
      handleAuthError(error);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleAuthError(error: any) {
    console.error(error);
    let errorMessage = 'An unexpected error occurred.';
    if (error instanceof FirebaseError) {
      switch (error.code) {
        case 'auth/user-not-found':
        case 'auth/wrong-password':
          errorMessage = 'Invalid email or password.';
          break;
        case 'auth/email-already-in-use':
          errorMessage = 'This email is already in use. Please log in.';
          break;
        case 'auth/invalid-phone-number':
          errorMessage = 'The phone number is not valid.';
          break;
        case 'auth/too-many-requests':
          errorMessage =
            'Too many requests. Please try again later.';
          break;
        case 'auth/code-expired':
          errorMessage = 'The OTP has expired. Please request a new one.';
          break;
        case 'auth/invalid-verification-code':
            errorMessage = 'Invalid OTP. Please try again.';
            break;
        default:
          errorMessage = error.message;
      }
    }
    toast({
      variant: 'destructive',
      title: 'Authentication Failed',
      description: errorMessage,
    });
  }
  
  const handleTabChange = () => {
    setShowOtpForm(false);
    phoneForm.reset();
    otpForm.reset();
  }

  const renderEmailForm = () => (
    <>
      <Form {...emailForm}>
        <form
          onSubmit={emailForm.handleSubmit(onEmailSubmit)}
          className="space-y-6"
        >
          <FormField
            control={emailForm.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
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
          <FormField
            control={emailForm.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="••••••••" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting
              ? 'Submitting...'
              : isSignUp
              ? 'Sign Up'
              : 'Login'}
          </Button>
        </form>
      </Form>
      <div className="mt-6 text-center text-sm">
        {isSignUp ? (
          <p>
            Already have an account?{' '}
            <Button
              variant="link"
              className="p-0 h-auto"
              onClick={() => setIsSignUp(false)}
            >
              Login
            </Button>
          </p>
        ) : (
          <p>
            Don't have an account?{' '}
            <Button
              variant="link"
              className="p-0 h-auto"
              onClick={() => setIsSignUp(true)}
            >
              Sign Up
            </Button>
          </p>
        )}
      </div>
    </>
  );

  const renderPhoneForm = () =>
    showOtpForm ? (
      <Form {...otpForm}>
        <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className="space-y-6">
          <FormField
            control={otpForm.control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Enter OTP</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="123456" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Verifying...' : 'Verify OTP & Sign Up'}
          </Button>
        </form>
      </Form>
    ) : (
      <Form {...phoneForm}>
        <form
          onSubmit={phoneForm.handleSubmit(onPhoneSubmit)}
          className="space-y-6"
        >
          <FormField
            control={phoneForm.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <div className="flex items-center">
                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-background text-sm text-muted-foreground">
                      +91
                    </span>
                    <Input
                      type="tel"
                      placeholder="9876543210"
                      className="rounded-l-none"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send OTP'}
          </Button>
        </form>
      </Form>
    );

  return (
    <div className="container py-12 md:py-16 flex items-center justify-center">
      <Card className="max-w-md w-full mx-auto shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl">
            {isSignUp ? 'Create an Account' : 'Welcome Back'}
          </CardTitle>
          <CardDescription>
            {isSignUp
              ? 'Sign up to start planning your dream wedding.'
              : 'Sign in to access your wedding plans.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isSignUp ? (
            <Tabs
              defaultValue="email"
              className="w-full"
              onValueChange={handleTabChange}
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="email">Email</TabsTrigger>
                <TabsTrigger value="phone">Phone</TabsTrigger>
              </TabsList>
              <TabsContent value="email" className="pt-6">
                {renderEmailForm()}
              </TabsContent>
              <TabsContent value="phone" className="pt-6">
                {renderPhoneForm()}
              </TabsContent>
            </Tabs>
          ) : (
            renderEmailForm()
          )}
        </CardContent>
      </Card>
      <div id="recaptcha-container"></div>
    </div>
  );
}
