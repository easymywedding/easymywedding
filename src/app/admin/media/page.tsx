'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import ImageWithFallback from '@/components/image-with-fallback';
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const groupImages = (images: ImagePlaceholder[]) => {
    const groups: Record<string, ImagePlaceholder[]> = {
        'Hero & Themes': [],
        'Planning & Tools': [],
        'Blog Posts': [],
        'Category Pages': [],
        'Popular Searches': [],
        'Vendor Profiles': [],
        'Gallery Images': [],
        'Avatars': [],
        'Other': []
    };

    images.forEach(image => {
        if (image.id.startsWith('hero-') || image.id.startsWith('theme-')) {
            groups['Hero & Themes'].push(image);
        } else if (image.id.startsWith('planning-tool-')) {
            groups['Planning & Tools'].push(image);
        } else if (image.id.startsWith('blog-')) {
            groups['Blog Posts'].push(image);
        } else if (image.id.startsWith('category-')) {
             groups['Category Pages'].push(image);
        } else if (image.id.startsWith('popular-')) {
             groups['Popular Searches'].push(image);
        } else if (image.id.startsWith('vendor-')) {
            groups['Vendor Profiles'].push(image);
        } else if (image.id.startsWith('gallery-')) {
            groups['Gallery Images'].push(image);
        } else if (image.id.startsWith('avatar-')) {
            groups['Avatars'].push(image);
        }
         else {
            groups['Other'].push(image);
        }
    });

    // Remove empty groups
    Object.keys(groups).forEach(key => {
        if (groups[key].length === 0) {
            delete groups[key];
        }
    });

    return groups;
};


export default function MediaManagementPage() {
  const { toast } = useToast();
  const [filter, setFilter] = useState('');

  const filteredImages = PlaceHolderImages.filter(image => 
    image.id.toLowerCase().includes(filter.toLowerCase()) || 
    image.description.toLowerCase().includes(filter.toLowerCase())
  );
  
  const groupedImages = groupImages(filteredImages);
  const activeAccordionItems = Object.keys(groupedImages);

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to Clipboard!',
      description: `The URL has been copied.`,
    });
  };

  return (
    <div className="min-h-screen bg-muted/40">
      <main className="flex-1 p-4 sm:px-6 sm:py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-headline text-4xl md:text-5xl font-bold">
              Media Management
            </h1>
            <p className="text-muted-foreground mt-2">View all website images and their URLs.</p>
            <div className="mt-4">
                <Button variant="outline" asChild>
                    <Link href="/admin/dashboard">Back to Dashboard</Link>
                </Button>
            </div>
          </div>
        </div>
        <Card className="mb-8">
            <CardHeader>
                <CardTitle>How to Update Images</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
                <p>This page allows you to view all the images used on the website. Currently, you cannot edit them directly from this dashboard.</p>
                <p>1. Find the image you want to replace in the list below.</p>
                <p>2. Copy its Image ID by clicking the copy button.</p>
                <p>3. Ask the AI assistant: "Please replace the image with ID [paste the ID here] with this new URL: [paste your new image URL here]."</p>
                <p>The assistant will then update the central image file for you.</p>
            </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Website Images</CardTitle>
            <CardDescription>A list of all images used across the site, grouped by section.</CardDescription>
             <div className="mt-4">
              <Input 
                placeholder="Filter by ID or description..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="max-w-sm"
              />
            </div>
          </CardHeader>
          <CardContent>
            {Object.keys(groupedImages).length > 0 ? (
                 <Accordion type="multiple" defaultValue={activeAccordionItems} className="w-full space-y-4">
                    {Object.entries(groupedImages).map(([groupName, images]) => (
                        <AccordionItem value={groupName} key={groupName} className="border-b-0">
                             <div className="border rounded-lg">
                                <AccordionTrigger className="p-4 hover:no-underline data-[state=open]:border-b">
                                    <h3 className="font-headline text-xl">{groupName} ({images.length})</h3>
                                </AccordionTrigger>
                                <AccordionContent className="p-4">
                                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {images.map(image => (
                                            <Card key={image.id} className="overflow-hidden">
                                                <div className="relative h-48 w-full">
                                                <ImageWithFallback src={image.imageUrl} alt={image.description} fill className="object-cover" data-ai-hint={image.imageHint} />
                                                </div>
                                                <div className="p-4 space-y-3">
                                                    <div>
                                                        <Label htmlFor={`id-${image.id}`} className="text-xs font-medium text-muted-foreground">Image ID</Label>
                                                        <div className="flex items-center gap-2">
                                                            <Input id={`id-${image.id}`} readOnly value={image.id} className="text-xs h-8 font-mono" />
                                                            <Button size="sm" variant="outline" onClick={() => handleCopyToClipboard(image.id)}>Copy</Button>
                                                        </div>
                                                    </div>
                                                    <p className="text-sm text-muted-foreground pt-2">{image.description}</p>
                                                </div>
                                            </Card>
                                        ))}
                                    </div>
                                </AccordionContent>
                             </div>
                        </AccordionItem>
                    ))}
                 </Accordion>
            ) : (
                <div className="text-center py-16">
                    <p className="text-muted-foreground">No images found matching your filter.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

// Dummy Label component to satisfy TS until a real one is available
const Label = (props: React.LabelHTMLAttributes<HTMLLabelElement>) => (
    <label {...props} />
);
