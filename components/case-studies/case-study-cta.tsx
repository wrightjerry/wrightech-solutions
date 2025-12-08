import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

export function CaseStudyCTA() {
  return (
    <section className="py-12 sm:py-16 bg-primary text-primary-foreground">
      <div className="container px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
            Ready to Achieve Similar Results?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Let's discuss how AI, automation, and full-stack development can
            transform your business operations and drive measurable ROI.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-6"
            >
              <Link href="/contact">
                <Calendar className="mr-2 h-5 w-5" />
                Book a Discovery Call
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              <Link href="/case-studies">
                View More Case Studies
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>

          <p className="mt-6 text-sm opacity-75">
            Free consultation • Custom proposal • Response within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
}
