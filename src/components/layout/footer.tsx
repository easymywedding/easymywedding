import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t py-6 md:py-8">
      <div className="container flex flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
        <p className="text-center text-sm leading-loose text-muted-foreground">
          Built to make your dream Kerala wedding a reality. &copy; {new Date().getFullYear()} Ease My Wedding.
        </p>
        <Button asChild>
          <Link href="/register">Vendor Registration</Link>
        </Button>
      </div>
    </footer>
  );
}
