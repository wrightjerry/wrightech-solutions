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
import { ArrowRight, TrendingUp } from "lucide-react";

interface CaseStudy {
  title: string;
  industry: string;
  description: string;
  results: { metric: string; value: string }[];
  technologies: string[];
  slug: string;
}

interface ServiceCaseStudiesProps {
  serviceType?: "ai-chatbots" | "full-stack" | "automation";
  title?: string;
  studies?: CaseStudy[];
}

const caseStudiesByService = {
  "ai-chatbots": [
    {
      title: "E-commerce AI Chatbot",
      industry: "E-commerce",
      description:
        "RAG-powered customer support bot that reduced response time by 85% and increased conversion rates by 32%.",
      results: [
        { metric: "Response Time", value: "85% faster" },
        { metric: "Conversion Rate", value: "+32%" },
      ],
      technologies: ["LangChain", "OpenAI", "Pinecone", "Next.js"],
      slug: "ecommerce-ai-chatbot",
    },
    {
      title: "Real Estate Lead Qualification",
      industry: "Real Estate",
      description:
        "Multi-agent system for lead scoring and CRM integration, improving qualified lead rate by 60%.",
      results: [
        { metric: "Qualified Leads", value: "+60%" },
        { metric: "Sales Cycle", value: "-25%" },
      ],
      technologies: ["LangGraph", "HubSpot API", "Python", "AWS"],
      slug: "real-estate-leads",
    },
  ],
  "full-stack": [
    {
      title: "SaaS Platform Development",
      industry: "Technology",
      description:
        "Built scalable multi-tenant SaaS platform handling 50,000+ users with 99.9% uptime.",
      results: [
        { metric: "Users Supported", value: "50,000+" },
        { metric: "Uptime", value: "99.9%" },
      ],
      technologies: ["Next.js", "PostgreSQL", "AWS", "Stripe"],
      slug: "saas-platform",
    },
    {
      title: "E-learning Platform",
      industry: "Education",
      description:
        "Full-stack learning management system with video streaming and progress tracking.",
      results: [
        { metric: "Load Time", value: "<2 seconds" },
        { metric: "User Engagement", value: "+45%" },
      ],
      technologies: ["React", "Node.js", "MongoDB", "Vercel"],
      slug: "elearning-platform",
    },
  ],
  automation: [
    {
      title: "Healthcare Automation System",
      industry: "Healthcare",
      description:
        "n8n workflow automation for patient scheduling and follow-ups, saving 15 hours per week.",
      results: [
        { metric: "Time Saved", value: "15 hrs/week" },
        { metric: "No-shows", value: "-40%" },
      ],
      technologies: ["n8n", "Supabase", "Twilio", "React"],
      slug: "healthcare-automation",
    },
    {
      title: "Marketing Automation Suite",
      industry: "Marketing",
      description:
        "Complete marketing workflow automation connecting CRM, email, and social media platforms.",
      results: [
        { metric: "Lead Processing", value: "10x faster" },
        { metric: "Campaign ROI", value: "+150%" },
      ],
      technologies: ["Make.com", "HubSpot", "Zapier", "OpenAI"],
      slug: "marketing-automation",
    },
  ],
};

export function ServiceCaseStudies({
  serviceType,
  title,
  studies,
}: ServiceCaseStudiesProps) {
  // Support both formats: either serviceType prop or title+studies props
  const caseStudies =
    studies || (serviceType ? caseStudiesByService[serviceType] : []);
  const sectionTitle = title || "Related Case Studies";

  return (
    <section className="py-20 sm:py-32 bg-muted/30">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            {sectionTitle}
          </h2>
          <p className="text-lg text-muted-foreground">
            Real results from similar projects and implementations
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {caseStudies?.map((study, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300"
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{study.industry}</Badge>
                  <TrendingUp className="h-4 w-4 text-accent" />
                </div>
                <CardTitle className="text-xl group-hover:text-accent transition-colors">
                  {study.title}
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {study.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Results */}
                <div className="grid grid-cols-2 gap-4">
                  {study.results.map((result, resultIndex) => (
                    <div key={resultIndex} className="text-center">
                      <div className="text-lg font-bold text-accent">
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
          <Button asChild size="lg">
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
