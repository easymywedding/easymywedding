
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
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
  createUserWithEmailAndPassword,
} from 'firebase/auth';
import { useFirestore } from '@/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { vendorCategories } from '@/lib/data';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FirebaseError } from 'firebase/app';
import type { VendorImage } from '@/lib/types';

const passwordSchema = z
  .string()
  .min(6, { message: 'Password must be at least 6 characters.' });

const step1Schema = z.object({
  vendorName: z
    .string()
    .min(2, { message: 'Vendor name must be at least 2 characters.' }),
  businessName: z
    .string()
    .min(2, { message: 'Business name must be at least 2 characters.' }),
  category: z.string({ required_error: 'Please select a category.' }),
  city: z.string().min(2, { message: 'City is required.' }),
});

const step2Schema = z.object({
  contactPerson: z
    .string()
    .min(2, { message: 'Contact person name is required.' }),
  emailId: z.string().email({ message: 'Please enter a valid email address.' }),
  password: passwordSchema,
  confirmPassword: passwordSchema,
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

const step3Schema = z.object({
  phoneNumber: z.string().min(10, { message: 'Phone number is required.' }),
  servicesOffered: z
    .string()
    .min(1, { message: 'Please list at least one service.' }),
  priceRange: z.string().min(3, { message: 'Price range is required.' }),
  description: z
    .string()
    .min(20, { message: 'Description must be at least 20 characters.' })
    .max(500),
  websiteUrl: z.string().url({ message: 'Please enter a valid URL.' }).optional().or(z.literal('')),
});

const Step1 = () => (
  <div className="space-y-6">
    <FormField
      name="vendorName"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Your Name</FormLabel>
          <FormControl>
            <Input placeholder="e.g., John Doe" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
    <FormField
      name="businessName"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Business Name</FormLabel>
          <FormControl>
            <Input placeholder="e.g., Pixel Perfect Snaps" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
    <FormField
      name="category"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Service Category</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select a service you provide" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {vendorCategories.filter(cat => !cat.hidden).map((cat) => (
                <SelectItem key={cat.slug} value={cat.name}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
    <FormField
      name="city"
      render={({ field }) => (
        <FormItem>
          <FormLabel>City / Location</FormLabel>
          <FormControl>
            <Input placeholder="e.g., Kochi" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  </div>
);

const Step2 = () => (
    <div className="space-y-6">
        <FormField
            name="contactPerson"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Contact Person</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Jane Smith" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        <FormField
            name="emailId"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Login Email</FormLabel>
                <FormControl>
                    <Input
                    type="email"
                    placeholder="you@example.com"
                    {...field}
                    />
                </FormControl>
                 <FormDescription>
                    This email will be used for login and communication.
                </FormDescription>
                <FormMessage />
                </FormItem>
            )}
            />
        <FormField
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
        <FormField
            name="confirmPassword"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Confirm Password</FormLabel>
                <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
  </div>
);

const Step3 = () => (
    <div className="space-y-6">
       <FormField
            name="phoneNumber"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                    <Input type="tel" placeholder="e.g., 9876543210" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        <FormField
            name="servicesOffered"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Services Offered</FormLabel>
                <FormControl>
                    <Textarea placeholder="List your key services, separated by commas." {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        <FormField
            name="priceRange"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Price Range</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., ₹50,000 - ₹1,50,000" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        <FormField
            name="description"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Short Description / Bio</FormLabel>
                <FormControl>
                    <Textarea
                    placeholder="Tell us a little bit about your services (max 500 characters)"
                    className="resize-none"
                    rows={5}
                    {...field}
                    />
                </FormControl>
                <FormDescription>
                    This will be displayed on your public vendor profile.
                </FormDescription>
                <FormMessage />
                </FormItem>
            )}
            />
        <FormField
            name="websiteUrl"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Website or Social Media Link (Optional)</FormLabel>
                <FormControl>
                    <Input placeholder="https://instagram.com/yourprofile" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
    </div>
);


export default function RegisterPage() {
  const { toast } = useToast();
  const router = useRouter();
  const firestore = useFirestore();
  const auth = getAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    resolver: zodResolver(
        step === 1 ? step1Schema : step === 2 ? step2Schema : step3Schema
    ),
  });

  const handleNext = async () => {
    const isValid = await form.trigger();
    if (isValid) {
      setFormData((prev) => ({ ...prev, ...form.getValues() }));
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  async function onSubmit(values: any) {
    setIsSubmitting(true);
    const finalData = { ...formData, ...values };

    try {
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            finalData.emailId,
            finalData.password
        );
        const user = userCredential.user;

        // Create a user document
        await setDoc(doc(firestore, "users", user.uid), {
          id: user.uid,
          email: user.email,
          role: 'Vendor',
          vendorId: user.uid, // Link to the vendors collection
        });

        const selectedCategory = vendorCategories.find(cat => cat.name === finalData.category);
        const businessSlug = finalData.businessName.toLowerCase().replace(/ & /g, ' and ').replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');

        // Create the vendor document
        const vendorData = {
            id: user.uid,
            slug: businessSlug,
            vendorName: finalData.vendorName,
            businessName: finalData.businessName,
            category: finalData.category,
            categorySlug: selectedCategory?.slug, // Use the slug from the data file
            contactPerson: finalData.contactPerson,
            emailId: finalData.emailId,
            phoneNumber: finalData.phoneNumber,
            city: finalData.city,
            servicesOffered: finalData.servicesOffered.split(',').map((s: string) => s.trim()),
            priceRange: finalData.priceRange,
            description: finalData.description,
            websiteUrl: finalData.websiteUrl || '',
            businessLogo: null,
            galleryImages: [],
            dateOfRegistration: serverTimestamp(),
            status: 'Pending',
        };

        await setDoc(doc(firestore, 'vendors', user.uid), vendorData);

        toast({
            title: 'Registration Submitted!',
            description:
            'Thank you for registering. We will review your application and get back to you soon. Please check your email to verify your account.',
        });

        router.push('/vendor-login');

    } catch (error) {
        console.error("Registration Error: ", error);
        let errorMessage = "An unexpected error occurred during registration.";
        if (error instanceof FirebaseError) {
            if (error.code === 'auth/email-already-in-use') {
                errorMessage = "This email is already registered. Please use a different email or log in as a customer.";
            }
        }
        toast({
            variant: 'destructive',
            title: 'Registration Failed',
            description: errorMessage,
        });
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <div className="container py-12 md:py-16">
      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">
            Join Our Network of Vendors
          </CardTitle>
          <CardDescription>
            Step {step} of 3: Fill out the form below to be featured on Ease My Wedding.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {step === 1 && <Step1 />}
              {step === 2 && <Step2 />}
              {step === 3 && <Step3 />}

              <div className="flex justify-between items-center">
                {step > 1 && (
                  <Button type="button" variant="outline" onClick={handleBack}>
                    <ArrowLeft className="mr-2" /> Back
                  </Button>
                )}
                <div className="flex-grow"></div>
                {step < 3 && (
                  <Button type="button" onClick={handleNext}>
                    Next <ArrowRight className="ml-2" />
                  </Button>
                )}
                {step === 3 && (
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Complete Registration'}
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
