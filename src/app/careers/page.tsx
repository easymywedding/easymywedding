
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const jobOpenings = [
  {
    title: "Senior Software Engineer",
    location: "Kochi, Kerala (Hybrid)",
    department: "Technology",
  },
  {
    title: "Vendor Partnership Manager",
    location: "Thiruvananthapuram, Kerala",
    department: "Business Development",
  },
  {
    title: "Digital Marketing Specialist",
    location: "Remote",
    department: "Marketing",
  },
];

export default function CareersPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          Join Our Team
        </h1>
        <p className="text-lg text-muted-foreground">
          Help us build the future of wedding planning in Kerala. We're looking for passionate, creative, and driven individuals to join our growing family.
        </p>
      </div>
      <div className="max-w-3xl mx-auto mt-12 space-y-6">
        {jobOpenings.map((job, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{job.title}</CardTitle>
              <CardDescription>{job.department}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{job.location}</p>
              <Button asChild>
                <Link href={`mailto:careers@easemywedding.com?subject=Application for ${job.title}`}>Apply Now</Link>
              </Button>
            </CardContent>
          </Card>
        ))}

        <div className="text-center pt-8">
            <h3 className="text-xl font-semibold">Don't see a role for you?</h3>
            <p className="text-muted-foreground mt-2">We're always looking for talent. Send your resume to <a href="mailto:careers@easemywedding.com" className="text-primary hover:underline">careers@easemywedding.com</a>.</p>
        </div>
      </div>
    </div>
  );
}
