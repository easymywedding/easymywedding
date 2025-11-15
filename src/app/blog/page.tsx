
'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import ImageWithFallback from '@/components/image-with-fallback';
import { blogPosts } from '@/lib/blog-data';
import { getImageById } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function BlogPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          Wedding Blogs & Tips
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Your guide to planning the perfect Kerala wedding, with expert advice, trends, and inspiration.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => {
          const postImage = getImageById(post.imageId);
          return (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
              <Card className="h-full flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl">
                {postImage && (
                  <CardHeader className="p-0 relative h-64">
                    <ImageWithFallback
                      src={postImage.imageUrl}
                      alt={post.title}
                      fill
                      className="object-cover"
                      data-ai-hint={postImage.imageHint}
                    />
                  </CardHeader>
                )}
                <CardContent className="p-6 flex-grow">
                  <Badge variant="outline" className="mb-2">{post.category}</Badge>
                  <CardTitle className="font-headline text-2xl group-hover:text-primary transition-colors">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="mt-3">
                    {post.excerpt}
                  </CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0 text-sm text-muted-foreground">
                  By {post.author} on {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}
                </CardFooter>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
