
'use client';

import { useParams, notFound, useRouter } from 'next/navigation';
import { blogPosts } from '@/lib/blog-data';
import { getImageById } from '@/lib/placeholder-images';
import ImageWithFallback from '@/components/image-with-fallback';
import Link from 'next/link';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;

  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const postImage = getImageById(post.imageId);

  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <Breadcrumb className="mb-8">
            <BreadcrumbList>
                <BreadcrumbItem>
                <BreadcrumbLink asChild>
                    <Link href="/">Home</Link>
                </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                 <BreadcrumbLink asChild>
                    <Link href="/blog">Blog</Link>
                </BreadcrumbLink>
                </BreadcrumbItem>
                 <BreadcrumbSeparator />
                <BreadcrumbItem>
                <BreadcrumbPage>{post.title}</BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>


        <article>
          <header className="mb-8">
            <Badge variant="outline" className="mb-4">{post.category}</Badge>
            <h1 className="font-headline text-4xl md:text-5xl font-bold !leading-tight tracking-tight">
              {post.title}
            </h1>
            <div className="mt-4 flex items-center gap-x-6 gap-y-2 text-sm text-muted-foreground flex-wrap">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>By {post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    timeZone: 'UTC'
                  })}
                </span>
              </div>
            </div>
          </header>

          {postImage && (
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg mb-8">
              <ImageWithFallback
                src={postImage.imageUrl}
                alt={post.title}
                fill
                className="object-cover"
                priority
                data-ai-hint={postImage.imageHint}
              />
            </div>
          )}

          <div className="prose prose-lg dark:prose-invert max-w-none mx-auto">
             <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
          </div>
        </article>
      </div>
    </div>
  );
}
