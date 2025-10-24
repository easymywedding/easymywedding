import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const tips = [
  {
    title: 'Start Planning Early',
    description:
      'Begin planning at least 12-18 months in advance. This gives you ample time to book your preferred vendors and venues without stress.',
  },
  {
    title: 'Set a Realistic Budget',
    description:
      'Establish a clear budget from the outset. Track all your expenses to avoid overspending. Allocate funds for major categories like venue, catering, and attire.',
  },
  {
    title: 'Create a Guest List',
    description:
      'Create your guest list early on as it will influence many of your decisions, from your venue size to your catering costs.',
  },
  {
    title: 'Choose the Right Venue',
    description:
      'Select a venue that aligns with your theme, guest count, and budget. For a Kerala wedding, consider traditional homes, modern resorts, or beautiful backwater locations.',
  },
  {
    title: 'Hire a Wedding Planner',
    description:
      'A local wedding planner can be invaluable, especially for navigating Kerala\'s unique traditions and vendor landscape. They can save you time, money, and a lot of stress.',
  },
  {
    title: 'Embrace Local Traditions',
    description:
      'Incorporate beautiful Kerala traditions like the \'Talikettu\' and \'Sadhya\' feast to make your wedding authentic and memorable.',
  },
];

export default function WeddingTipsPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          Kerala Wedding Planning Tips
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Expert advice to help you plan your perfect day with ease and joy.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tips.map((tip, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{tip.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{tip.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
