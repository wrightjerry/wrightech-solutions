import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Code, Lightbulb } from "lucide-react"

export default function ResourcesSection() {
  const resources = [
    {
      icon: BookOpen,
      title: "AI Chatbot Implementation Guide",
      description: "Step-by-step guide to building production-ready AI chatbots with LangGraph and RAG.",
      link: "/blog/building-production-ready-ai-chatbots",
      category: "Guide",
    },
    {
      icon: Code,
      title: "n8n Automation Best Practices",
      description: "Proven patterns for building reliable, scalable automation workflows.",
      link: "/blog/n8n-automation-best-practices",
      category: "Tutorial",
    },
    {
      icon: Lightbulb,
      title: "Full-Stack Architecture Patterns",
      description: "Modern approaches to building scalable web applications with AI integration.",
      link: "/blog/full-stack-architecture-patterns",
      category: "Architecture",
    },
  ]

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Helpful Resources</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Learn from my experience building AI systems and automation workflows for businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {resources.map((resource, index) => {
            const Icon = resource.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className="w-6 h-6 text-blue-600" />
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      {resource.category}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{resource.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-4">{resource.description}</p>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={resource.link}>Read More</Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center">
          <Button asChild>
            <Link href="/blog">View All Resources</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
