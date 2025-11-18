import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

interface ServiceCTAProps {
  title: string;
  description: string;
  variant?: "light" | "dark";
}

export function ServiceCTA({
  title,
  description,
  variant = "light",
}: ServiceCTAProps) {
  const isDark = variant === "dark";

  return (
    <section
      className={`py-20 sm:py-32 ${
        isDark ? "bg-primary text-primary-foreground" : "bg-muted/30"
      }`}
    >
      <div className="container px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
            {title}
          </h2>
          <p
            className={`text-lg mb-8 ${
              isDark ? "opacity-90" : "text-muted-foreground"
            }`}
          >
            {description}
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              variant={isDark ? "secondary" : "default"}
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
              className={`text-lg px-8 py-6 ${
                isDark
                  ? "border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                  : "bg-transparent"
              }`}
            >
              <Link href="/pricing">
                Get a Proposal
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>

          <p
            className={`mt-6 text-sm ${
              isDark ? "opacity-75" : "text-muted-foreground"
            }`}
          >
            Free consultation • No commitment required • Response within 24
            hours
          </p>
        </div>
      </div>
    </section>
  );
}
