

'use client';

import { useParams, useRouter } from 'next/navigation';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import type { Vendor, VendorPlan } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray } from 'react-hook-form';
import * as z from 'zod';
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { vendorCategories } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';
import { Switch } from '@/components/ui/switch';
import { Plus, Trash2 } from 'lucide-react';

const vendorPlanSchema = z.object({
  name: z.string().min(2, 'Package name is required.'),
  price: z.string().min(1, 'Price is required.'),
  features: z.string().min(10, 'Features are required.'),
});

const editVendorSchema = z.object({
  vendorName: z.string().min(2, { message: 'Owner name must be at least 2 characters.' }),
  businessName: z.string().min(2, { message: 'Business name must be at least 2 characters.' }),
  category: z.string({ required_error: 'Please select a category.' }),
  city: z.string().min(2, { message: 'City is required.' }),
  contactPerson: z.string().min(2, { message: 'Contact person name is required.' }),
  emailId: z.string().email({ message: 'Please enter a valid email address.' }),
  phoneNumber: z.string().min(10, { message: 'Phone number is required.' }),
  servicesOffered: z.string().min(1, { message: 'Please list at least one service.' }),
  priceRange: z.string().min(3, { message: 'Price range is required.' }),
  about: z.string().min(20, { message: 'About section must be at least 20 characters.' }),
  websiteUrl: z.string().url({ message: 'Please enter a valid URL.' }).optional().or(z.literal('')),
  whatsapp: z.string().optional(),
  instagram: z.string().optional(),
  listingType: z.enum(['Free', 'Premium', 'Sponsored']).optional(),
  featured: z.boolean().optional(),
  plans: z.array(vendorPlanSchema).optional(),
});

type EditVendorFormValues = z.infer<typeof editVendorSchema>;

export default function EditVendorPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const vendorId = params.vendorId as string;
  const firestore = useFirestore();

  const vendorDocRef = useMemoFirebase(
    () => (firestore && vendorId ? doc(firestore, 'vendors', vendorId) : null),
    [firestore, vendorId]
  );
  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [user, firestore]
  );

  const { data: vendorData, isLoading: isVendorLoading } = useDoc<Vendor>(vendorDocRef);
  const { data: userData } = useDoc(userDocRef);

  const form = useForm<EditVendorFormValues>({
    resolver: zodResolver(editVendorSchema),
    defaultValues: {
      featured: false,
      plans: [],
    },
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "plans"
  });


  useEffect(() => {
    if (vendorData) {
      form.reset({
        ...vendorData,
        listingType: vendorData.listingType || 'Free',
        servicesOffered: Array.isArray(vendorData.servicesOffered) 
          ? vendorData.servicesOffered.join(', ') 
          : '',
        featured: vendorData.featured || false,
        plans: vendorData.plans?.map(p => ({...p, features: p.features.join('\n')})) || [],
      });
    }
  }, [vendorData, form]);

  const canEdit = user && (user.uid === vendorId || userData?.role === 'Admin');

  async function onSubmit(values: EditVendorFormValues) {
    if (!vendorDocRef || !canEdit) {
        toast({ variant: 'destructive', title: 'Error', description: 'You do not have permission to edit this profile.'});
        return;
    }
    try {
      const selectedCategory = vendorCategories.find(cat => cat.name === values.category);

      const vendorDataToSave: Partial<Vendor> = {
        vendorName: values.vendorName,
        businessName: values.businessName,
        category: values.category,
        city: values.city,
        contactPerson: values.contactPerson,
        emailId: values.emailId,
        phoneNumber: values.phoneNumber,
        servicesOffered: values.servicesOffered.split(',').map(s => s.trim()),
        priceRange: values.priceRange,
        about: values.about,
        websiteUrl: values.websiteUrl,
        whatsapp: values.whatsapp,
        instagram: values.instagram,
        service: values.category,
        categorySlug: selectedCategory?.slug,
        plans: values.plans?.map(p => ({...p, features: p.features.split('\n').map(f => f.trim()).filter(f => f)})) || [],
      };
      
      if (!vendorData?.slug) {
        vendorDataToSave.slug = values.businessName.toLowerCase().replace(/ & /g, ' and ').replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
      }
      
      if (userData?.role === 'Admin') {
          vendorDataToSave.listingType = values.listingType;
          vendorDataToSave.featured = values.featured;
      }

      await updateDoc(vendorDocRef, vendorDataToSave);
      toast({
        title: 'Profile Updated',
        description: `Successfully updated ${values.businessName}.`,
      });
      router.push(userData?.role === 'Admin' ? '/admin/vendors' : '/vendors/dashboard');
    } catch (error) {
      console.error('Error updating vendor:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not update vendor details.',
      });
    }
  }

  const isLoading = isUserLoading || isVendorLoading;

  if (isLoading) {
    return (
      <div className="container py-12">
        <Skeleton className="h-8 w-1/4 mb-4" />
        <Skeleton className="h-4 w-1/2 mb-8" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!vendorData || !canEdit) {
    return (
      <div className="container py-16 text-center">
        <h1 className="font-headline text-3xl font-bold">Access Denied</h1>
        <p className="mt-4 text-muted-foreground">You do not have permission to view or edit this page.</p>
        <Button asChild className="mt-6">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12 md:py-16">
      <div className="mb-8">
        <Button variant="outline" asChild>
          <Link href={userData?.role === 'Admin' ? '/admin/vendors' : '/vendors/dashboard'}>Back to Dashboard</Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Edit Profile: {vendorData.businessName}</CardTitle>
          <CardDescription>
            Make changes to your profile below. Click save when you're done.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              {/* Business and Owner Info */}
              <div className="p-6 border rounded-lg">
                <h3 className="text-lg font-semibold mb-4 border-b pb-2">Business Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="businessName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Business Name</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="vendorName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Owner Name</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Contact Info */}
              <div className="p-6 border rounded-lg">
                <h3 className="text-lg font-semibold mb-4 border-b pb-2">Contact & Location</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <FormField
                    control={form.control}
                    name="contactPerson"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Contact Person</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phoneNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl><Input type="tel" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="emailId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Login Email</FormLabel>
                        <FormControl><Input readOnly disabled {...field} /></FormControl>
                        <FormDescription>The login email cannot be changed.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>City / Location</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="websiteUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Website Link</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="whatsapp"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>WhatsApp Number (with country code)</FormLabel>
                        <FormControl><Input placeholder='e.g., 919876543210' {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="instagram"
                    render={({ field }) => (
                      <FormItem className='md:col-span-2'>
                        <FormLabel>Instagram Username (without @)</FormLabel>
                        <FormControl><Input placeholder='e.g., myvendorprofile' {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

               {/* Service Details */}
              <div className="p-6 border rounded-lg">
                <h3 className="text-lg font-semibold mb-4 border-b pb-2">Service Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Service Category</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select a service" /></SelectTrigger></FormControl>
                            <SelectContent>
                              {vendorCategories.filter(cat => !cat.hidden).map((cat) => (
                                <SelectItem key={cat.slug} value={cat.name}>{cat.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="priceRange"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pricing Details (e.g., "Starts at ₹50,000")</FormLabel>
                          <FormControl><Input {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="servicesOffered"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Services Offered</FormLabel>
                          <FormControl><Textarea placeholder="List services, separated by commas." {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="about"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>About Section</FormLabel>
                          <FormControl><Textarea rows={8} className="resize-none" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                </div>
                 <div className="mt-6 border-t pt-6">
                    <Button asChild variant="secondary">
                        <Link href={`/vendors/dashboard/media`}>Manage Portfolio Photos & Videos</Link>
                    </Button>
                    <p className="text-sm text-muted-foreground mt-2">Manage your logo and gallery from the media dashboard.</p>
                </div>
              </div>
              
              {/* Packages Section */}
              <div className="p-6 border rounded-lg">
                <h3 className="text-lg font-semibold mb-4 border-b pb-2">Pricing & Packages</h3>
                <div className="space-y-6">
                  {fields.map((field, index) => (
                    <div key={field.id} className="p-4 border rounded-md relative space-y-4">
                      <h4 className="font-medium">Package {index + 1}</h4>
                       <FormField
                        control={form.control}
                        name={`plans.${index}.name`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Package Name</FormLabel>
                            <FormControl><Input placeholder="e.g., Basic, Premium" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`plans.${index}.price`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Price</FormLabel>
                            <FormControl><Input placeholder="e.g., 50,000 or 1,200/plate" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`plans.${index}.features`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Features / Services Included</FormLabel>
                            <FormControl><Textarea placeholder="Enter one feature per line." {...field} /></FormControl>
                             <FormDescription>Each line will be shown as a separate bullet point.</FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       <Button type="button" variant="destructive" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={() => remove(index)}>
                          <Trash2 className="h-4 w-4" />
                       </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => append({ name: '', price: '', features: '' })}
                  >
                    <Plus className="mr-2 h-4 w-4" /> Add Package
                  </Button>
                </div>
              </div>
                
              {/* Admin Controls - Only visible to Admins */}
              {userData?.role === 'Admin' && (
                <div className="p-6 border rounded-lg">
                    <h3 className="text-lg font-semibold mb-4 border-b pb-2">Admin Controls</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                        control={form.control}
                        name="listingType"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Listing Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Select a listing type" /></SelectTrigger></FormControl>
                                <SelectContent>
                                    <SelectItem value="Free">Free</SelectItem>
                                    <SelectItem value="Premium">Premium</SelectItem>
                                    <SelectItem value="Sponsored">Sponsored</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormDescription>Determines vendor priority in listings.</FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="featured"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <FormLabel>Feature on Homepage</FormLabel>
                                <FormDescription>
                                Show this vendor in the featured section.
                                </FormDescription>
                            </div>
                            <FormControl>
                                <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                />
                            </FormControl>
                            </FormItem>
                        )}
                        />
                    </div>
                </div>
              )}


              <div className="flex justify-end gap-4 mt-8">
                <Button type="button" variant="outline" onClick={() => router.push(userData?.role === 'Admin' ? '/admin/vendors' : '/vendors/dashboard')}>
                  Cancel
                </Button>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

