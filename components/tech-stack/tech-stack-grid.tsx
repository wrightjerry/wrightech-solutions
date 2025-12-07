import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Bot,
  Database,
  Cloud,
  Workflow,
  Code,
  Globe,
  MessageSquare,
  Shield,
} from "lucide-react";

const techCategories = [
  {
    icon: Bot,
    title: "AI & LLM Frameworks",
    description:
      "Advanced AI and machine learning tools for intelligent applications",
    technologies: [
      "OpenAI GPT-4",
      "Claude",
      "LangGraph",
      "LangChain",
      "LlamaIndex",
      "Hugging Face",
      "TensorFlow",
      "PyTorch",
    ],
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    icon: Database,
    title: "Vector & Traditional Databases",
    description:
      "Scalable data storage solutions for AI and traditional applications",
    technologies: [
      "Pinecone",
      "FAISS",
      "Weaviate",
      "Chroma",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Redis",
    ],
    color: "bg-green-500/10 text-green-500",
  },
  {
    icon: Code,
    title: "Web Development",
    description:
      "Modern frameworks for building responsive, performant web applications",
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "Express.js",
      "Tailwind CSS",
    ],
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    icon: Workflow,
    title: "Automation Platforms",
    description:
      "No-code and low-code tools for workflow automation and integration",
    technologies: [
      "n8n",
      "Make.com",
      "Zapier",
      "Microsoft Power Automate",
      "Apify",
      "Puppeteer",
      "Selenium",
    ],
    color: "bg-orange-500/10 text-orange-500",
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    description: "Scalable cloud platforms and deployment solutions",
    technologies: [
      "AWS",
      "Azure",
      "Google Cloud",
      "Vercel",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Terraform",
    ],
    color: "bg-cyan-500/10 text-cyan-500",
  },
  {
    icon: MessageSquare,
    title: "Communication & APIs",
    description:
      "Integration tools for messaging, communication, and third-party services",
    technologies: [
      "WhatsApp API",
      "Slack",
      "Twilio",
      "Resend",
      "Stripe",
      "REST APIs",
      "GraphQL",
      "Webhooks",
    ],
    color: "bg-pink-500/10 text-pink-500",
  },
  {
    icon: Globe,
    title: "CRM & Business Tools",
    description: "Enterprise integrations for customer relationship management",
    technologies: [
      "HubSpot",
      "Salesforce",
      "Zoho",
      "Pipedrive",
      "GoHighLevel",
      "Airtable",
      "Notion",
      "Google Workspace",
    ],
    color: "bg-indigo-500/10 text-indigo-500",
  },
  {
    icon: Shield,
    title: "Security & Monitoring",
    description:
      "Tools for ensuring security, compliance, and performance monitoring",
    technologies: [
      "Auth.js",
      "Supabase Auth",
      "Sentry",
      "LogRocket",
      "DataDog",
      "New Relic",
      "Cloudflare",
      "Let's Encrypt",
    ],
    color: "bg-red-500/10 text-red-500",
  },
];

export function TechStackGrid() {
  return (
    <section className="py-20 sm:py-32">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Technology Categories
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive expertise across the entire technology stack for AI
            and automation solutions
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
          {techCategories.map((category, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-lg ${category.color}`}
                  >
                    <category.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                  </div>
                </div>
                <CardDescription className="text-base leading-relaxed">
                  {category.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.technologies.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="secondary"
                      className="text-sm"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="bg-accent/5 border-accent/20 p-8">
            <h3 className="text-2xl font-bold mb-4">
              Always Learning, Always Evolving
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              The technology landscape moves fast, and so do we. We continuously
              evaluate and adopt new tools and frameworks to ensure our clients
              benefit from the latest innovations in AI, automation, and web
              development.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Badge variant="outline">Continuous Learning</Badge>
              <Badge variant="outline">Technology Evaluation</Badge>
              <Badge variant="outline">Best Practices</Badge>
              <Badge variant="outline">Performance Optimization</Badge>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
