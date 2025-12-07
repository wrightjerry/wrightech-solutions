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
    title: "AI-Powered Financial Translation Platform",
    industry: "Finance/Forex",
    description:
      "Proprietary AI translation platform for 20-year financial translation agency, reducing costs by 70% while maintaining 96% accuracy and enabling competitive pricing.",
    results: [
      { metric: "Cost Reduction", value: "70%" },
      { metric: "Turnaround Time", value: "85% faster" },
      { metric: "Profit Margin", value: "+120%" },
    ],
    technologies: ["React", "TypeScript", "MongoDB", "DeepL API", "OpenAI"],
    slug: "hqls-translation-platform",
    icon: Rocket,
  },
  {
    title: "AI Chatbot Consulting Platform - Kefford Playbooks",
    industry: "Business Consulting",
    description:
      "Built 'A.C.T.' AI chatbot delivering personalized business consulting playbooks in 10 minutes with 60%+ conversion rates and 20-30% ROI guarantees.",
    results: [
      { metric: "Automation", value: "100%" },
      { metric: "Conversion Rate", value: "60%+" },
      { metric: "Delivery Time", value: "10 min" },
    ],
    technologies: ["Chatfuel", "Google Docs API", "Stripe", "OpenAI GPT-4"],
    slug: "kefford-consulting-act-bot",
    icon: Users,
  },
  {
    title: "Case Flow Investigator - AI Investigation Platform",
    industry: "Legal/Investigation",
    description:
      "Revolutionary AI platform for private investigators with 4-minute report generation, RAG-powered analysis, and autonomous AI assistant—reducing report writing by 90%.",
    results: [
      { metric: "Report Time", value: "90% reduction" },
      { metric: "Billable Hours", value: "+156%" },
      { metric: "Case Throughput", value: "+180%" },
    ],
    technologies: ["React", "Node.js", "MongoDB", "OpenAI GPT-5", "RAG"],
    slug: "case-flow-investigator",
    icon: Zap,
  },
];

export function CaseStudies() {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Real Client Success Stories
          </h2>
          <p className="text-lg text-muted-foreground">
            Transformative AI and automation solutions with measurable business
            impact
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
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
              View All Case Studies
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
