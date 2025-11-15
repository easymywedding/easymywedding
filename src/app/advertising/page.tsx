
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

const advertisingTiers = [
    {
        name: "Basic Listing",
        price: "Free",
        features: [
            "Appear in category searches",
            "Basic profile with contact info",
            "Up to 5 gallery images",
        ],
        cta: "Register Now",
        href: "/register"
    },
    {
        name: "Premium Listing",
        price: "Contact Us",
        features: [
            "All features of Basic Listing",
            "Appear higher in search results",
            "Featured on homepage carousel",
            "Unlimited gallery images",
            "Direct inquiry form"
        ],
        cta: "Get in Touch",
        href: "/settings/customer-support"
    }
];

export default function AdvertisingPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          Grow Your Wedding Business
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Connect with thousands of couples planning their wedding in Kerala. Choose a plan that's right for you.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-12">
        {advertisingTiers.map((tier) => (
          <Card key={tier.name} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline text-3xl">{tier.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col flex-grow">
              <p className="text-4xl font-bold mb-6">{tier.price}</p>
              <ul className="space-y-4 text-muted-foreground flex-grow">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 mt-1 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8 w-full">
                <Link href={tier.href}>{tier.cta}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
