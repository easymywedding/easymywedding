
'use client';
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
import { useRouter } from 'next/navigation';
import type { BlogPost } from '@/lib/types';
import { useFirestore } from '@/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const blogPostSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  slug: z.string().min(3, 'URL slug must be at least 3 characters.').regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens.'),
  author: z.string().min(2, 'Author name is required.'),
  category: z.string({ required_error: 'Please select a category.' }),
  excerpt: z.string().min(20, 'Excerpt must be at least 20 characters.').max(200),
  content: z.string().min(100, 'Content must be at least 100 characters.'),
});

type BlogPostFormValues = z.infer<typeof blogPostSchema>;

export default function NewBlogPostPage() {
  const router = useRouter();
  const { toast } = useToast();
  const firestore = useFirestore();

  const form = useForm<BlogPostFormValues>({
    resolver: zodResolver(blogPostSchema),
    defaultValues: {
        title: '',
        slug: '',
        author: '',
        excerpt: '',
        content: '',
    },
  });
  
  async function onSubmit(values: BlogPostFormValues) {
    if (!firestore) return;
    
    const postRef = doc(firestore, 'posts', values.slug);
    const docSnap = await getDoc(postRef);

    if (docSnap.exists()) {
        form.setError('slug', {
            type: 'manual',
            message: 'This slug is already in use. Please choose a unique one.',
        });
        return;
    }

    try {
        const newPost: BlogPost = {
            ...values,
            date: new Date().toISOString(),
            imageId: 'blog-destinations', // Default placeholder
        };
        
        await setDoc(postRef, newPost);

        toast({
        title: 'Post Created!',
        description: 'Your new blog post has been published.',
        });
        router.push('/admin/blog');

    } catch (error) {
        console.error("Error creating post:", error);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'There was a problem creating your post.',
        });
    }
  }

  return (
    <div className="container py-12 md:py-16">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Create New Blog Post</CardTitle>
          <CardDescription>Fill out the details below to publish a new article.</CardDescription>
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
                    <FormControl><Input placeholder="e.g., Top 10 Wedding Destinations" {...field} /></FormControl>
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
                        <FormControl><Input placeholder="e.g., top-10-destinations" {...field} /></FormControl>
                        <FormDescription>This is the unique identifier for the URL.</FormDescription>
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
                    <FormControl><Input placeholder="e.g., Anjali Menon" {...field} /></FormControl>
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
                    <FormControl><Textarea rows={3} placeholder="A short, catchy summary to display on the blog listing page." className="resize-none" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Content (Markdown Supported)</FormLabel>
                    <FormControl><Textarea rows={15} placeholder="Write your full article here. Use Markdown for headings, lists, etc." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => router.push('/admin/blog')}>
                  Cancel
                </Button>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? 'Publishing...' : 'Publish Post'}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
