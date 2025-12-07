"use client"

import { Badge } from "@/components/ui/badge"
import { Code, Database, Cloud, Zap, Bot, MessageSquare, Globe } from "lucide-react"
import { motion } from "framer-motion"

const techCategories = [
  {
    category: "AI & LLM",
    icon: Bot,
    technologies: ["OpenAI", "Claude", "LangGraph", "LangChain", "Hugging Face"],
    gradient: "from-purple-500/10 to-pink-500/10",
    iconColor: "text-purple-600",
  },
  {
    category: "Vector DBs",
    icon: Database,
    technologies: ["Pinecone", "FAISS", "Weaviate", "Chroma", "Qdrant"],
    gradient: "from-blue-500/10 to-cyan-500/10",
    iconColor: "text-blue-600",
  },
  {
    category: "Web Development",
    icon: Code,
    technologies: ["Next.js", "React", "Node.js", "TypeScript", "Python"],
    gradient: "from-green-500/10 to-emerald-500/10",
    iconColor: "text-green-600",
  },
  {
    category: "Automation",
    icon: Zap,
    technologies: ["n8n", "Make.com", "Zapier", "Apify", "Puppeteer"],
    gradient: "from-yellow-500/10 to-orange-500/10",
    iconColor: "text-yellow-600",
  },
  {
    category: "Cloud & Infrastructure",
    icon: Cloud,
    technologies: ["AWS", "Azure", "GCP", "Vercel", "Docker"],
    gradient: "from-indigo-500/10 to-purple-500/10",
    iconColor: "text-indigo-600",
  },
  {
    category: "Databases",
    icon: Database,
    technologies: ["PostgreSQL", "MongoDB", "MySQL", "Supabase", "Redis"],
    gradient: "from-red-500/10 to-pink-500/10",
    iconColor: "text-red-600",
  },
  {
    category: "Messaging & APIs",
    icon: MessageSquare,
    technologies: ["WhatsApp API", "Slack", "Twilio", "REST", "GraphQL"],
    gradient: "from-teal-500/10 to-cyan-500/10",
    iconColor: "text-teal-600",
  },
]

export function TechStack() {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-muted/30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="container relative z-10 px-4">
        <motion.div
          className="mx-auto max-w-3xl text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Badge className="mb-6 px-4 py-2 bg-primary/10 text-primary border-primary/20">
            <Globe className="mr-2 h-4 w-4" />
            Technology Stack
          </Badge>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl mb-6">
            <span className="gradient-primary bg-clip-text text-transparent">Cutting-Edge</span>
            <span className="block">Technology Stack</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Advanced tools and frameworks for building robust, scalable solutions that drive business results
          </p>
        </motion.div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {techCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
            >
              <div className="group relative overflow-hidden rounded-3xl glass border-primary/10 hover:border-primary/30 transition-all duration-500 hover:shadow-premium-lg p-8 h-full">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10 space-y-6">
                  <div className="text-center">
                    <motion.div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300 mx-auto mb-4 group-hover:scale-110`}
                      whileHover={{ rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <category.icon className={`h-8 w-8 ${category.iconColor}`} />
                    </motion.div>
                    <h3 className="font-heading text-xl font-bold mb-6 group-hover:text-primary transition-colors duration-300">
                      {category.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3">
                    {category.technologies.map((tech, techIndex) => (
                      <motion.div
                        key={techIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: techIndex * 0.05 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <Badge className="text-sm px-3 py-1 bg-background/80 text-foreground border-primary/20 hover:bg-primary/10 hover:border-primary/30 transition-all duration-300">
                          {tech}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
