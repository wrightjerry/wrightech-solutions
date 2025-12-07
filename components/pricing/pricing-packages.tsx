import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, ArrowRight, Star } from "lucide-react";

const packages = [
  {
    name: "SaaS MVP",
    price: "$25,000 - $50,000",
    duration: "8-12 weeks",
    description:
      "Launch your SaaS MVP with core features and subscription management",
    features: [
      "Multi-tenant architecture setup",
      "User authentication & RBAC",
      "Stripe subscription integration",
      "Admin dashboard & analytics",
      "Onboarding flow (3-5 steps)",
      "API foundation & documentation",
      "Email notifications & workflows",
      "30-day post-launch support",
    ],
    ideal: [
      "Pre-seed startups",
      "Solo founders",
      "SaaS MVP validation",
      "Early traction phase",
    ],
  },
  {
    name: "SaaS Growth",
    price: "$50,000 - $100,000",
    duration: "12-16 weeks",
    description:
      "Scale your SaaS with integrations, automation, and customer success features",
    features: [
      "Everything in SaaS MVP",
      "10+ native integrations (Zapier, Slack, etc.)",
      "Customer health scoring system",
      "Automated onboarding & NPS surveys",
      "Usage analytics & behavior tracking",
      "AI chatbot for tier-1 support",
      "Feature flagging & A/B testing",
      "Payment dunning & recovery",
      "60-day priority support",
    ],
    ideal: [
      "Series A SaaS companies",
      "Growing customer base",
      "Expansion revenue focus",
      "Reducing churn priority",
    ],
    popular: true,
  },
  {
    name: "Enterprise SaaS",
    price: "$100,000+",
    duration: "16-24 weeks",
    description:
      "Enterprise-grade SaaS platform with advanced security, compliance, and scale",
    features: [
      "Everything in SaaS Growth",
      "SSO & advanced security (SOC 2, GDPR)",
      "White-label & custom branding",
      "Advanced API & webhook infrastructure",
      "Multi-language & multi-currency",
      "Advanced analytics & reporting suite",
      "Dedicated CS automation workflows",
      "Marketplace integrations strategy",
      "90-day dedicated support + SLA",
      "Performance optimization & scaling",
    ],
    ideal: [
      "Series B+ SaaS",
      "Enterprise customers",
      "Compliance requirements",
      "Global expansion",
    ],
  },
];

export function PricingPackages() {
  return (
    <section className="py-20 sm:py-32">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Choose Your Package
          </h2>
          <p className="text-lg text-muted-foreground">
            All packages include discovery, architecture, development, testing,
            deployment, and support
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg, index) => (
            <Card
              key={index}
              className={`relative ${
                pkg.popular ? "border-accent shadow-lg scale-105" : ""
              } hover:shadow-xl transition-all duration-300`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-accent text-accent-foreground px-4 py-1">
                    <Star className="mr-1 h-3 w-3" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                <div className="text-3xl font-bold text-accent mb-2">
                  {pkg.price}
                </div>
                <div className="text-sm text-muted-foreground mb-4">
                  {pkg.duration}
                </div>
                <CardDescription className="text-base">
                  {pkg.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Features */}
                <div>
                  <h4 className="font-semibold mb-3">What's Included</h4>
                  <ul className="space-y-2">
                    {pkg.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start text-sm"
                      >
                        <Check className="mr-2 h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Ideal For */}
                <div>
                  <h4 className="font-semibold mb-3">Ideal For</h4>
                  <div className="flex flex-wrap gap-2">
                    {pkg.ideal.map((item, itemIndex) => (
                      <Badge
                        key={itemIndex}
                        variant="secondary"
                        className="text-xs"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button
                  asChild
                  className={`w-full ${
                    pkg.popular ? "bg-accent hover:bg-accent/90" : ""
                  }`}
                  variant={pkg.popular ? "default" : "outline"}
                >
                  <Link href="/contact">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Custom Package */}
        <div className="mt-12">
          <Card className="bg-muted/30">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Custom Package</CardTitle>
              <CardDescription className="text-lg">
                Need something unique? Let's build a custom solution tailored to
                your specific requirements.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="grid gap-4 md:grid-cols-3 mb-6">
                <div>
                  <div className="font-semibold">Complex Integrations</div>
                  <div className="text-sm text-muted-foreground">
                    Legacy system connections
                  </div>
                </div>
                <div>
                  <div className="font-semibold">Unique Requirements</div>
                  <div className="text-sm text-muted-foreground">
                    Industry-specific needs
                  </div>
                </div>
                <div>
                  <div className="font-semibold">Large Scale Projects</div>
                  <div className="text-sm text-muted-foreground">
                    Enterprise implementations
                  </div>
                </div>
              </div>
              <Button asChild size="lg">
                <Link href="/contact">
                  Request Custom Proposal
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
