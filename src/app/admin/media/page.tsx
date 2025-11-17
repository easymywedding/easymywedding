
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ImageWithFallback from '@/components/image-with-fallback';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Check, X, Copy } from 'lucide-react';


type GroupedImages = {
    [key: string]: ImagePlaceholder[];
};

export default function SiteMediaPage() {
  const { toast } = useToast();
  const [filter, setFilter] = useState('');

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
        title: 'Copied to Clipboard!',
        description: `ID: ${text}`,
    });
  }

  const groupedImages: GroupedImages = PlaceHolderImages.reduce((acc, image) => {
    const key = image.id.split('-')[0]; // Group by prefix like 'hero', 'vendor', 'gallery'
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(image);
    return acc;
  }, {} as GroupedImages);

  const filteredGroups = Object.keys(groupedImages)
    .filter(groupName => groupName.toLowerCase().includes(filter.toLowerCase()) || groupedImages[groupName].some(img => img.description.toLowerCase().includes(filter.toLowerCase())))
    .reduce((acc, groupName) => {
        acc[groupName] = groupedImages[groupName];
        return acc;
    }, {} as GroupedImages);


  return (
    <div className="min-h-screen bg-muted/40">
      <main className="flex-1 p-4 sm:px-6 sm:py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-headline text-4xl md:text-5xl font-bold">
              Site Media Management
            </h1>
            <p className="text-muted-foreground mt-2">View and manage common images across the website.</p>
             <div className="mt-4">
                <Button variant="outline" asChild>
                    <Link href="/admin/dashboard">Back to Dashboard</Link>
                </Button>
            </div>
          </div>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Image Library</CardTitle>
            <CardDescription>
              This page displays all common images used throughout the site from <code>src/lib/placeholder-images.json</code>.
              To change an image, tell the AI which image `ID` you want to change and provide the new image URL.
            </CardDescription>
             <div className="mt-4">
              <Input 
                placeholder="Filter by group or description..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="max-w-sm"
              />
            </div>
          </CardHeader>
          <CardContent>
            {Object.keys(filteredGroups).length > 0 ? (
                 <Accordion type="multiple" defaultValue={Object.keys(filteredGroups)} className="w-full space-y-4">
                    {Object.entries(filteredGroups).map(([groupName, images]) => (
                        <AccordionItem value={groupName} key={groupName} className="border-b-0">
                             <div className="border rounded-lg">
                                <AccordionTrigger className="p-4 hover:no-underline data-[state=open]:border-b capitalize">
                                    <h3 className="font-headline text-xl">{groupName} Images</h3>
                                </AccordionTrigger>
                                <AccordionContent className="p-4">
                                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                        {images.map(image => (
                                            <Card key={image.id} className="overflow-hidden">
                                                <div className="relative h-48 w-full">
                                                  <ImageWithFallback src={image.imageUrl} alt={image.description} fill className="object-cover" />
                                                </div>
                                                <CardContent className="p-4 space-y-2">
                                                    <p className="text-sm text-muted-foreground">{image.description}</p>
                                                    <div className="flex items-center gap-2">
                                                        <Badge variant="outline" className="font-mono">{image.id}</Badge>
                                                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => copyToClipboard(image.id)}>
                                                            <Copy className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </CardContent>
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
