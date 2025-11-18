import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

export function TechStackCTA() {
  return (
    <section className="py-20 sm:py-32 bg-primary text-primary-foreground">
      <div className="container px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
            Ready to Leverage These Technologies?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Let's discuss which technologies are the best fit for your specific
            project requirements and business goals.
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
                Discuss Your Project
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              <Link href="/case-studies">
                See Technologies in Action
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>

          <p className="mt-6 text-sm opacity-75">
            Free technology consultation • Architecture recommendations • No
            commitment required
          </p>
        </div>
      </div>
    </section>
  );
}
