
'use client';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, deleteDoc, doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { MoreHorizontal, PenSquare, Plus, Trash2, Eye } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { BlogPost } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AdminBlogPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const postsQuery = useMemoFirebase(() => (firestore ? collection(firestore, 'posts') : null), [firestore]);
  const { data: posts, isLoading: isPostsLoading } = useCollection<BlogPost>(postsQuery);

  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const handleDeletePost = async (slug: string) => {
    if (!firestore) return;
    try {
      const postDocRef = doc(firestore, 'posts', slug);
      await deleteDoc(postDocRef);
      toast({
        title: 'Post Deleted',
        description: 'The blog post has been removed.',
      });
    } catch (error) {
      console.error('Error deleting post:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not delete post.',
      });
    } finally {
      setIsAlertOpen(false);
      setSelectedPost(null);
    }
  };

  const openConfirmationDialog = (post: BlogPost) => {
    setSelectedPost(post);
    setIsAlertOpen(true);
  };

  return (
    <>
    <div className="min-h-screen bg-muted/40">
        <main className="flex-1 p-4 sm:px-6 sm:py-12">
             <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-headline text-4xl md:text-5xl font-bold">
                        Blog Management
                    </h1>
                    <p className="text-muted-foreground mt-2">Create, edit, and manage your blog posts.</p>
                     <div className="mt-4">
                        <Button variant="outline" asChild>
                            <Link href="/admin/dashboard">Back to Dashboard</Link>
                        </Button>
                    </div>
                </div>
                <Button asChild>
                    <Link href="/admin/blog/new"><Plus className="mr-2 h-4 w-4" /> New Post</Link>
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>All Posts</CardTitle>
                    <CardDescription>A list of all blog posts on your website.</CardDescription>
                </CardHeader>
                <CardContent>
                <div className="rounded-md border">
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Author</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>
                            <span className="sr-only">Actions</span>
                        </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isUserLoading || isPostsLoading ? (
                            [...Array(5)].map((_, i) => (
                            <TableRow key={i}>
                                <TableCell colSpan={5}><Skeleton className="h-8 w-full" /></TableCell>
                            </TableRow>
                            ))
                        ) : posts && posts.length > 0 ? (
                        posts.map((post) => (
                            <TableRow key={post.slug}>
                            <TableCell className="font-medium">{post.title}</TableCell>
                            <TableCell><Badge variant="outline">{post.category}</Badge></TableCell>
                            <TableCell>{post.author}</TableCell>
                            <TableCell>{new Date(post.date).toLocaleDateString()}</TableCell>
                            <TableCell>
                                <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button aria-haspopup="true" size="icon" variant="ghost">
                                    <MoreHorizontal className="h-4 w-4" />
                                    <span className="sr-only">Toggle menu</span>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                    <DropdownMenuItem asChild>
                                      <Link href={`/admin/blog/edit/${post.slug}`}><PenSquare className="mr-2 h-4 w-4" />Edit</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                      <Link href={`/blog/${post.slug}`} target="_blank"><Eye className="mr-2 h-4 w-4" />View</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem
                                        className="text-destructive"
                                        onSelect={() => openConfirmationDialog(post)}
                                    >
                                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                            </TableRow>
                        ))
                        ) : (
                        <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center">
                            No posts found.
                            </TableCell>
                        </TableRow>
                        )}
                    </TableBody>
                    </Table>
                </div>
                </CardContent>
            </Card>
        </main>
    </div>
    <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
                This will permanently delete the post "{selectedPost?.title}". This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => handleDeletePost(selectedPost!.slug)}
              className={"bg-destructive hover:bg-destructive/90"}
            >
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
