import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SearchX } from "lucide-react";
import { site } from "@/config/site";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background pt-20">
      <div className="text-center px-4 max-w-lg">
        <div className="w-24 h-24 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-8">
          <SearchX size={48} />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-primary mb-4">
          Page Not Found
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          We couldn't find the page you're looking for. It might have been moved or the link might be incorrect.
        </p>
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-primary-foreground">
          <Link href="/">Return to Home</Link>
        </Button>
        <div className="mt-12 text-sm text-muted-foreground/60">
          {site.name} — Jodhpur
        </div>
      </div>
    </div>
  );
}
