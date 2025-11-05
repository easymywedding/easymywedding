export default function CustomerSupportPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-8">
          Customer Support
        </h1>
        <div className="space-y-4 text-muted-foreground">
            <p className="text-lg">
                We're here to help! If you have any questions or need assistance, please don't hesitate to reach out to us.
            </p>
            <div className="text-left bg-card p-6 rounded-lg shadow-sm border inline-block">
                <h2 className="font-semibold text-foreground text-xl mb-2">Contact Information</h2>
                <p><strong>Email:</strong> <a href="mailto:support@easemywedding.com" className="text-primary hover:underline">support@easemywedding.com</a></p>
                <p><strong>Phone:</strong> +91 123 456 7890 (Mon-Fri, 9am - 6pm IST)</p>
            </div>
            <p className="pt-4">
                Our team will get back to you as soon as possible.
            </p>
        </div>
      </div>
    </div>
  );
}
