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
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signOut,
} from 'firebase/auth';
import { useFirestore } from '@/firebase';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { FirebaseError } from 'firebase/app';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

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

const GoogleIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
    <path d="M1 1h22v22H1z" fill="none" />
  </svg>
);

const FacebookIcon = () => (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54v-2.78h2.54v-2.075c0-2.522 1.492-3.912 3.824-3.912.942 0 1.944.07 1.944.07v2.461h-1.26c-1.243 0-1.63.596-1.63 1.59v1.87h2.773l-.443 2.78h-2.33v7.009A9.994 9.994 0 0022 12z" fill="#1877F2"/>
    </svg>
)

export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const firestore = useFirestore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [confirmationResult, setConfirmationResult] =
    useState<ConfirmationResult | null>(null);
  const [showOtpForm, setShowOtpForm] = useState(false);

  const auth = getAuth();
  const redirectUrl = searchParams.get('redirect') || '/';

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
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          values.email,
          values.password
        );
        const user = userCredential.user;
        
        // Create user profile in Firestore
        await setDoc(doc(firestore, "users", user.uid), {
            id: user.uid,
            email: user.email,
            role: 'Customer',
            dateOfRegistration: serverTimestamp(),
        });

        toast({
          title: 'Account Created!',
          description: "You've been successfully signed up.",
        });
        
        router.push('/welcome');
        
      } else {
        const userCredential = await signInWithEmailAndPassword(auth, values.email, values.password);
        const user = userCredential.user;

        const userDocRef = doc(firestore, 'users', user.uid);
        const userDocSnap = await getDoc(userDocRef);

        if (userDocSnap.exists()) {
            const role = userDocSnap.data().role;
            if (role === 'Vendor') {
                router.push('/vendors/dashboard');
            } else if (role === 'Admin') {
                router.push('/admin/dashboard');
            } else {
                router.push(redirectUrl);
            }
            toast({
                title: 'Logged In!',
                description: 'Welcome back!',
            });
        } else {
            router.push(redirectUrl);
            toast({
                title: 'Logged In!',
                description: 'Welcome back!',
            });
        }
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
      const result = await confirmationResult.confirm(values.otp);
      const user = result.user;

      // Create user profile in Firestore
       await setDoc(doc(firestore, "users", user.uid), {
            id: user.uid,
            email: user.email, // This will be null for phone auth
            phone: user.phoneNumber,
            role: 'Customer',
            dateOfRegistration: serverTimestamp(),
        });

      router.push('/welcome');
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
  
  const handleSocialSignIn = async (provider: 'google' | 'facebook') => {
      setIsSubmitting(true);
      try {
          const authProvider = provider === 'google' ? new GoogleAuthProvider() : new FacebookAuthProvider();
          const result = await signInWithPopup(auth, authProvider);
          const user = result.user;

          const userDocRef = doc(firestore, 'users', user.uid);
          const userDocSnap = await getDoc(userDocRef);

          if (userDocSnap.exists()) {
              const role = userDocSnap.data().role;
              if (role === 'Vendor') {
                  router.push('/vendors/dashboard');
              } else if (role === 'Admin') {
                  router.push('/admin/dashboard');
              } else {
                  // Create or merge user profile for existing customer
                  await setDoc(userDocRef, {
                    id: user.uid,
                    email: user.email,
                    role: 'Customer',
                    dateOfRegistration: serverTimestamp(),
                  }, { merge: true });
                  router.push(redirectUrl);
              }
              toast({
                  title: 'Logged In!',
                  description: `You have been successfully signed in with ${provider.charAt(0).toUpperCase() + provider.slice(1)}.`,
              });
          } else {
            // New user via social login
             await setDoc(userDocRef, {
                id: user.uid,
                email: user.email,
                role: 'Customer',
                dateOfRegistration: serverTimestamp(),
             }, { merge: true });

            router.push(redirectUrl);
            toast({
                title: 'Logged In!',
                description: `You have been successfully signed in with ${provider.charAt(0).toUpperCase() + provider.slice(1)}.`,
            });
          }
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
        case 'auth/account-exists-with-different-credential':
          errorMessage = 'An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.';
          break;
        case 'auth/popup-closed-by-user':
          errorMessage = 'Sign-in process was cancelled.';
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

const renderSocials = () => (
    <div className="mt-6 space-y-4">
        <div className="relative">
            <div className="absolute inset-0 flex items-center">
                <Separator />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                    Or continue with
                </span>
            </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" onClick={() => handleSocialSignIn('google')} disabled={isSubmitting}>
                <GoogleIcon />
                <span className="ml-2">Google</span>
            </Button>
            <Button variant="outline" onClick={() => handleSocialSignIn('facebook')} disabled={isSubmitting}>
                <FacebookIcon />
                <span className="ml-2">Facebook</span>
            </Button>
        </div>
    </div>
)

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
            <>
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
              {renderSocials()}
            </>
          ) : (
            <>
              {renderEmailForm()}
              {renderSocials()}
            </>
          )}
           <div className="mt-6 text-center text-sm">
            <p>
              Are you a vendor?{' '}
              <Button asChild variant="link" className="p-0 h-auto">
                <Link href="/vendor-login">Vendor Login</Link>
              </Button>
            </p>
          </div>
        </CardContent>
      </Card>
      <div id="recaptcha-container"></div>
    </div>
  );
}
