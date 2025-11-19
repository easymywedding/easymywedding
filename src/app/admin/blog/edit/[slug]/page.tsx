
'use client';
import { useParams, useRouter, notFound } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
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
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import type { BlogPost } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect } from 'react';

const blogPostSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  slug: z.string().min(3, 'URL slug must be at least 3 characters.').regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens.'),
  author: z.string().min(2, 'Author name is required.'),
  category: z.string({ required_error: 'Please select a category.' }),
  excerpt: z.string().min(20, 'Excerpt must be at least 20 characters.').max(200),
  content: z.string().min(100, 'Content must be at least 100 characters.'),
});

type BlogPostFormValues = z.infer<typeof blogPostSchema>;

export default function EditBlogPostPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const firestore = useFirestore();
  const slug = params.slug as string;

  const postDocRef = useMemoFirebase(() => (firestore && slug ? doc(firestore, 'posts', slug) : null), [firestore, slug]);
  const { data: post, isLoading } = useDoc<BlogPost>(postDocRef);

  const form = useForm<BlogPostFormValues>({
    resolver: zodResolver(blogPostSchema),
  });

  useEffect(() => {
    if (post) {
      form.reset(post);
    }
  }, [post, form]);

  async function onSubmit(values: BlogPostFormValues) {
    if (!firestore) return;
    
    try {
      // If the slug is changed, we need to create a new document and delete the old one.
      // This is a complex operation and for simplicity, we'll assume the slug is not changed or handle it as an update.
      // For a real-world scenario, you'd need a more robust slug change strategy.
      if (post && values.slug !== post.slug) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Changing the URL slug is not supported in this simple editor. Please create a new post.',
        });
        return;
      }
      
      const postRef = doc(firestore, 'posts', values.slug);
      await setDoc(postRef, { ...post, ...values }, { merge: true });

      toast({
        title: 'Post Updated!',
        description: 'Your blog post has been successfully updated.',
      });
      router.push('/admin/blog');
    } catch (error) {
        console.error("Error updating post:", error);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'There was a problem updating your post.',
        });
    }
  }
  
  if (isLoading) {
    return <div className="container py-12"><Skeleton className="h-96 w-full" /></div>
  }

  if (!post && !isLoading) {
    notFound();
  }

  return (
    <div className="container py-12 md:py-16">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Edit Blog Post</CardTitle>
          <CardDescription>Make changes to your post below. Click save when you're done.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Post Title</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="slug"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>URL Slug</FormLabel>
                        <FormControl><Input {...field} readOnly disabled /></FormControl>
                        <FormDescription>The slug cannot be changed after creation.</FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="Destinations">Destinations</SelectItem>
                                <SelectItem value="Food & Catering">Food & Catering</SelectItem>
                                <SelectItem value="Fashion & Style">Fashion & Style</SelectItem>
                                <SelectItem value="Photography">Photography</SelectItem>
                                <SelectItem value="Tips & Advice">Tips & Advice</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>
               <FormField
                control={form.control}
                name="author"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Author</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="excerpt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Excerpt / Short Summary</FormLabel>
                    <FormControl><Textarea rows={3} className="resize-none" {...field} /></FormControl>
                    <FormDescription>This summary is shown on the main blog page.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Content (Markdown)</FormLabel>
                    <FormControl><Textarea rows={15} {...field} /></FormControl>
                     <FormDescription>Write your post content using Markdown for formatting.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => router.push('/admin/blog')}>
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
