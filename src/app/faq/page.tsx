import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
    {
        question: "What is Ease My Wedding?",
        answer: "Ease My Wedding is a comprehensive online platform designed to simplify the process of planning a wedding in Kerala. We connect couples with a wide range of verified vendors, provide planning tools, and offer inspiration and advice."
    },
    {
        question: "How do I find vendors on your site?",
        answer: "You can browse vendors by category from our 'Vendors' page or use the search bar on the homepage to find specific services or vendors in your city. Each vendor has a detailed profile with photos, reviews, and pricing information."
    },
    {
        question: "Is it free to use Ease My Wedding?",
        answer: "Yes, for couples planning their wedding, our platform is completely free to use. You can browse vendors, save favorites, and use our planning tools at no cost."
    },
    {
        question: "How can I register my business as a vendor?",
        answer: "We'd love to have you! You can click on the 'Register your Business' link in the footer or navigate to the /register page. Fill out the form, and our team will review your application."
    },
    {
        question: "How do reviews work?",
        answer: "Only couples who have booked a vendor through our platform or can provide proof of service are able to leave a review. This ensures that all reviews are genuine and trustworthy."
    },
    {
        question: "Do you offer wedding planning services directly?",
        answer: "We are a platform that connects you with professional wedding planners. While we don't plan weddings ourselves, we provide you with all the resources and contacts you need to do so."
    }
]

export default function FaqPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">
            Frequently Asked Questions
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
            Find answers to common questions about our platform and services.
            </p>
        </div>
        <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-lg font-semibold text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground">
                    {faq.answer}
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      </div>
    </div>
  );
}
