import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

export function AboutCTA() {
  return (
    <section className="py-20 sm:py-32 bg-primary text-primary-foreground">
      <div className="container px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
            Let's Build Something Amazing Together
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Ready to transform your business with AI, automation, and modern web
            development? Let's discuss your vision and create a plan to make it
            reality.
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
                Schedule a Call
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              <Link href="/case-studies">
                View My Work
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>

          <p className="mt-6 text-sm opacity-75">
            Free consultation • No sales pressure • Let's explore what's
            possible
          </p>
        </div>
      </div>
    </section>
  );
}
