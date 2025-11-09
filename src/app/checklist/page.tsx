import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const checklistItems = [
  {
    category: "12+ Months Out: Getting Started",
    tasks: [
      "Set a wedding budget",
      "Create a preliminary guest list",
      "Choose a wedding date and time",
      "Book your venue(s)",
      "Hire a wedding planner, if desired",
      "Research and book your photographer and videographer",
    ]
  },
  {
    category: "9-12 Months Out: Key Bookings",
    tasks: [
      "Book your caterer",
      "Book your decorator and florist",
      "Start shopping for your wedding attire",
      "Book the officiant",
      "Book your entertainment (DJ/band)",
      "Arrange transportation",
    ]
  },
  {
    category: "6-9 Months Out: Details, Details",
    tasks: [
        "Send out Save the Dates",
        "Book makeup and hair artists",
        "Purchase wedding rings",
        "Finalize the guest list",
        "Launch your wedding website",
        "Plan your honeymoon",
    ]
  },
  {
    category: "3-6 Months Out: Finalizing",
    tasks: [
        "Order wedding invitations",
        "Order wedding cake",
        "Finalize menu with caterer",
        "Finalize decor and floral arrangements",
        "Book accommodations for out-of-town guests",
        "Plan your Sangeet/Mehendi ceremony",
    ]
  },
    {
    category: "1-3 Months Out: The Homestretch",
    tasks: [
        "Send out wedding invitations",
        "Obtain your marriage license",
        "Have your final dress fitting",
        "Create a wedding day timeline",
        "Finalize seating chart",
        "Confirm details with all vendors",
    ]
  },
    {
    category: "The Week Of: Almost There!",
    tasks: [
        "Pack for your honeymoon",
        "Delegate wedding-day tasks",
        "Get a manicure and pedicure",
        "Assemble a wedding day emergency kit",
        "Enjoy your pre-wedding celebrations!",
        "Get a good night's sleep!",
    ]
  },
];

export default function ChecklistPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">
            Ultimate Wedding Checklist
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
            Your step-by-step guide to planning a stress-free wedding.
            </p>
        </div>
        <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
            {checklistItems.map((section, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-xl font-semibold text-left">{section.category}</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground">
                        <div className="space-y-4 pt-4">
                        {section.tasks.map((task, taskIndex) => (
                            <div key={taskIndex} className="flex items-center gap-3">
                                <Checkbox id={`task-${index}-${taskIndex}`} className="h-5 w-5"/>
                                <label htmlFor={`task-${index}-${taskIndex}`} className="text-base font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                    {task}
                                </label>
                            </div>
                        ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      </div>
    </div>
  );
}
