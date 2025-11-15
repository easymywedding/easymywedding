
'use client';
import { useUser } from '@/firebase';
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
import { MoreHorizontal, Users, Building, PenSquare, Plus, Trash2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { BlogPost } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { blogPosts } from '@/lib/blog-data';
import { Badge } from '@/components/ui/badge';

export default function AdminBlogPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  // In a real app, this would use useCollection from Firebase
  const [posts, setPosts] = useState<BlogPost[]>(blogPosts);
  const [isPostsLoading, setIsPostsLoading] = useState(false);

  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const handleDeletePost = (slug: string) => {
    // This is a mock deletion. In a real app, you'd call deleteDoc from Firestore.
    setPosts(posts.filter(p => p.slug !== slug));
    toast({
        title: "Post Deleted",
        description: "The blog post has been removed.",
    });
    setIsAlertOpen(false);
    setSelectedPost(null);
  };

  const openConfirmationDialog = (post: BlogPost) => {
    setSelectedPost(post);
    setIsAlertOpen(true);
  };

  return (
    <>
    <div className="min-h-screen bg-muted/40">
        <aside className="fixed inset-y-0 left-0 z-10 hidden w-60 flex-col border-r bg-background sm:flex">
            <div className="flex h-16 items-center gap-2 border-b px-6">
                <Link href="/admin/dashboard" className='font-bold text-lg'>Admin Panel</Link>
            </div>
            <nav className="flex-1 overflow-y-auto p-4">
                <ul className="space-y-2">
                    <li>
                        <Link href="/admin/dashboard" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
                            <Building className="h-4 w-4" />
                            Vendor Management
                        </Link>
                    </li>
                     <li>
                        <Link href="/admin/clients" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
                            <Users className="h-4 w-4" />
                            Client Management
                        </Link>
                    </li>
                     <li>
                        <Link href="/admin/blog" className="flex items-center gap-3 rounded-lg bg-muted px-3 py-2 text-primary transition-all hover:text-primary">
                            <PenSquare className="h-4 w-4" />
                            Blog Management
                        </Link>
                    </li>
                </ul>
            </nav>
        </aside>
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-64">
            <main className="flex-1 p-4 sm:px-6 sm:py-0">
                 <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="font-headline text-4xl md:text-5xl font-bold">
                            Blog Management
                        </h1>
                        <p className="text-muted-foreground mt-2">Create, edit, and manage your blog posts.</p>
                    </div>
                    <Button asChild>
                        <Link href="/admin/blog/new"><Plus className="mr-2 h-4 w-4" /> New Post</Link>
                    </Button>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>All Posts</CardTitle>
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
                                          <Link href={`/admin/blog/edit/${post.slug}`}>Edit</Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem asChild>
                                          <Link href={`/blog/${post.slug}`} target="_blank">View</Link>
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
