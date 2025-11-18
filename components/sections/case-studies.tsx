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
import { ArrowRight, Rocket, Users, Zap } from "lucide-react";

const caseStudies = [
  {
    title: "B2B SaaS Platform - Project Management Tool",
    industry: "SaaS",
    description:
      "Built multi-tenant SaaS platform with Stripe billing, team workspaces, and real-time collaboration. Scaled to 5,000+ active users.",
    results: [
      { metric: "MRR Growth", value: "+240%" },
      { metric: "Churn Rate", value: "3.2%" },
      { metric: "NPS Score", value: "72" },
    ],
    technologies: ["Next.js", "PostgreSQL", "Stripe", "WebSockets"],
    slug: "saas-project-management",
    icon: Rocket,
  },
  {
    title: "Customer Success Automation - SaaS Analytics",
    industry: "SaaS",
    description:
      "Automated onboarding, health scoring, and churn prediction system that reduced customer churn by 62% and increased expansion revenue.",
    results: [
      { metric: "Churn Reduction", value: "-62%" },
      { metric: "Expansion MRR", value: "+180%" },
      { metric: "Time-to-Value", value: "3x faster" },
    ],
    technologies: ["LangChain", "n8n", "Segment", "Intercom API"],
    slug: "customer-success-automation",
    icon: Users,
  },
  {
    title: "Native Integrations - CRM Sync Platform",
    industry: "SaaS",
    description:
      "Built 15+ native integrations (Salesforce, HubSpot, Pipedrive) with OAuth 2.0, webhook syncing, and Zapier app.",
    results: [
      { metric: "Integration Users", value: "+85%" },
      { metric: "API Uptime", value: "99.9%" },
      { metric: "Sync Speed", value: "4x faster" },
    ],
    technologies: ["OAuth 2.0", "Webhooks", "Redis", "PostgreSQL"],
    slug: "native-integrations",
    icon: Zap,
  },
];

export function CaseStudies() {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            SaaS Success Stories
          </h2>
          <p className="text-lg text-muted-foreground">
            Real growth metrics from SaaS platforms we've built and scaled
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {caseStudies.map((study, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-2 border-primary/10 hover:border-primary/30"
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Badge
                    variant="secondary"
                    className="bg-primary/10 text-primary"
                  >
                    {study.industry}
                  </Badge>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <study.icon className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {study.title}
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {study.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Results */}
                <div className="grid grid-cols-3 gap-4">
                  {study.results.map((result, resultIndex) => (
                    <div key={resultIndex} className="text-center">
                      <div className="text-lg font-bold text-primary">
                        {result.value}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {result.metric}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {study.technologies.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="outline"
                      className="text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="gradient-primary">
            <Link href="/case-studies">
              View All SaaS Case Studies
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
