import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center">
          {/* Main headline */}
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Ready to Scale Your SaaS?
          </h2>

          {/* Simple subheadline */}
          <p className="text-lg mb-8 opacity-90">
            Let's build a platform that drives revenue, retains customers, and
            scales with your growth.
          </p>

          {/* Primary CTA buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center mb-6">
            <Button asChild size="lg" variant="secondary" className="px-6 py-5">
              <Link href="/contact">
                <Calendar className="mr-2 h-4 w-4" />
                Book a Strategy Call
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="px-6 py-5 border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              <Link href="/case-studies">
                View Case Studies
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Simple trust line */}
          <p className="text-sm opacity-75">
            Free consultation • No commitment • 24-hour response
          </p>
        </div>
      </div>
    </section>
  );
}
