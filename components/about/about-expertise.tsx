import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, Code, Workflow, TrendingUp } from "lucide-react";

const expertiseAreas = [
  {
    icon: Bot,
    title: "AI Chatbots & Multi-Agent Systems",
    description:
      "LangGraph, LangChain, RAG pipelines, and conversational AI that drives business results",
    technologies: [
      "LangGraph",
      "LangChain",
      "OpenAI",
      "Claude",
      "Pinecone",
      "FAISS",
    ],
    achievements: [
      "85% average reduction in response times",
      "40% increase in lead conversion rates",
      "60% reduction in support ticket volume",
    ],
  },
  {
    icon: Code,
    title: "Full-Stack Development",
    description:
      "Modern web applications built for scale, performance, and maintainability",
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "TypeScript",
      "Python",
      "PostgreSQL",
    ],
    achievements: [
      "99.9% uptime for production applications",
      "Sub-2 second load times consistently",
      "50,000+ users supported on single platform",
    ],
  },
  {
    icon: Workflow,
    title: "Automation & Integration",
    description:
      "Workflow automation that connects systems and eliminates manual processes",
    technologies: [
      "n8n",
      "Make.com",
      "Zapier",
      "HubSpot",
      "Salesforce",
      "APIs",
    ],
    achievements: [
      "15+ hours saved per week on average",
      "95% reduction in manual data entry",
      "300% ROI within 6 months typical",
    ],
  },
];

export function AboutExpertise() {
  return (
    <section className="py-20 sm:py-32 bg-muted/30">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Core Expertise
          </h2>
          <p className="text-lg text-muted-foreground">
            Three specialized areas where I deliver exceptional results for
            businesses
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {expertiseAreas.map((area, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 mb-4">
                  <area.icon className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">{area.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {area.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Technologies */}
                <div>
                  <h4 className="font-semibold mb-3 text-sm">
                    Key Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {area.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                <div>
                  <h4 className="font-semibold mb-3 text-sm flex items-center">
                    <TrendingUp className="mr-2 h-4 w-4 text-accent" />
                    Typical Results
                  </h4>
                  <ul className="space-y-2">
                    {area.achievements.map((achievement, achievementIndex) => (
                      <li
                        key={achievementIndex}
                        className="flex items-start text-sm"
                      >
                        <div className="mr-2 mt-1.5 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
