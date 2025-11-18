"use client";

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
import { ArrowRight, Clock, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

// Mock data - in real implementation, this would come from the case studies API
const caseStudies = [
  {
    slug: "ecommerce-ai-chatbot",
    title: "E-commerce AI Chatbot",
    summary:
      "RAG-powered customer support bot that reduced response time by 85% and increased conversion rates by 32%.",
    industry: "E-commerce",
    services: ["AI Chatbots", "RAG Implementation"],
    stack: ["LangChain", "OpenAI", "Pinecone", "Next.js"],
    timeline: "6 weeks",
    results: [
      { metric: "Response Time", value: "85% faster" },
      { metric: "Conversion Rate", value: "+32%" },
      { metric: "Customer Satisfaction", value: "94%" },
    ],
    images: ["/case-study-ecommerce.jpg"],
  },
  {
    slug: "healthcare-automation",
    title: "Healthcare Automation System",
    summary:
      "n8n workflow automation for patient scheduling and follow-ups, saving 15 hours per week of manual work.",
    industry: "Healthcare",
    services: ["Automation", "Workflow Design"],
    stack: ["n8n", "Supabase", "Twilio", "React"],
    timeline: "4 weeks",
    results: [
      { metric: "Time Saved", value: "15 hrs/week" },
      { metric: "Appointment No-shows", value: "-40%" },
      { metric: "Patient Satisfaction", value: "96%" },
    ],
    images: ["/case-study-healthcare.jpg"],
  },
  {
    slug: "real-estate-leads",
    title: "Real Estate Lead Qualification",
    summary:
      "Multi-agent system for lead scoring and CRM integration, improving qualified lead rate by 60% and reducing sales cycle by 25%.",
    industry: "Real Estate",
    services: ["AI Chatbots", "Multi-Agent Systems"],
    stack: ["LangGraph", "HubSpot API", "Python", "AWS"],
    timeline: "8 weeks",
    results: [
      { metric: "Qualified Leads", value: "+60%" },
      { metric: "Sales Cycle", value: "-25%" },
      { metric: "Agent Productivity", value: "+45%" },
    ],
    images: ["/case-study-realestate.jpg"],
  },
  {
    slug: "saas-platform",
    title: "SaaS Platform Development",
    summary:
      "Built scalable multi-tenant SaaS platform handling 50,000+ users with 99.9% uptime and sub-2s load times.",
    industry: "Technology",
    services: ["Full-Stack Development", "Cloud Architecture"],
    stack: ["Next.js", "PostgreSQL", "AWS", "Stripe"],
    timeline: "12 weeks",
    results: [
      { metric: "Users Supported", value: "50,000+" },
      { metric: "Uptime", value: "99.9%" },
      { metric: "Load Time", value: "<2 seconds" },
    ],
    images: ["/case-study-saas.jpg"],
  },
  {
    slug: "marketing-automation",
    title: "Marketing Automation Suite",
    summary:
      "Complete marketing workflow automation connecting CRM, email, and social media platforms for 10x faster lead processing.",
    industry: "Marketing",
    services: ["Automation", "API Integration"],
    stack: ["Make.com", "HubSpot", "Zapier", "OpenAI"],
    timeline: "6 weeks",
    results: [
      { metric: "Lead Processing", value: "10x faster" },
      { metric: "Campaign ROI", value: "+150%" },
      { metric: "Manual Tasks", value: "-80%" },
    ],
    images: ["/case-study-marketing.jpg"],
  },
  {
    slug: "elearning-platform",
    title: "E-learning Platform",
    summary:
      "Full-stack learning management system with video streaming, progress tracking, and AI-powered content recommendations.",
    industry: "Education",
    services: ["Full-Stack Development", "AI Integration"],
    stack: ["React", "Node.js", "MongoDB", "Vercel"],
    timeline: "10 weeks",
    results: [
      { metric: "Load Time", value: "<2 seconds" },
      { metric: "User Engagement", value: "+45%" },
      { metric: "Course Completion", value: "+35%" },
    ],
    images: ["/case-study-education.jpg"],
  },
];

export function CaseStudiesGrid() {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {caseStudies.map((study, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
          whileHover={{ y: -8 }}
        >
          <Card className="group relative overflow-hidden h-full glass border-primary/10 hover:border-primary/30 transition-all duration-500 hover:shadow-premium-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <CardHeader className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  {study.industry}
                </Badge>
                <div className="flex items-center text-sm text-muted-foreground glass px-3 py-1 rounded-full">
                  <Clock className="mr-1 h-3 w-3" />
                  {study.timeline}
                </div>
              </div>
              <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300 mb-3">
                {study.title}
              </CardTitle>
              <CardDescription className="text-base leading-relaxed">
                {study.summary}
              </CardDescription>
            </CardHeader>

            <CardContent className="relative z-10 space-y-6">
              {/* Services */}
              <div className="flex flex-wrap gap-2">
                {study.services.map((service, serviceIndex) => (
                  <Badge
                    key={serviceIndex}
                    variant="outline"
                    className="text-xs border-primary/20 hover:bg-primary/10 transition-colors duration-300"
                  >
                    {service}
                  </Badge>
                ))}
              </div>

              {/* Results */}
              <div className="grid grid-cols-3 gap-3">
                {study.results.slice(0, 3).map((result, resultIndex) => (
                  <motion.div
                    key={resultIndex}
                    className="text-center p-3 rounded-2xl glass border-primary/10 group-hover:border-primary/20 transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center justify-center mb-1">
                      <TrendingUp className="h-3 w-3 text-primary mr-1" />
                    </div>
                    <div className="text-sm font-bold text-primary">
                      {result.value}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {result.metric}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {study.stack.slice(0, 4).map((tech, techIndex) => (
                  <Badge
                    key={techIndex}
                    className="text-xs bg-muted/50 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors duration-300"
                  >
                    {tech}
                  </Badge>
                ))}
                {study.stack.length > 4 && (
                  <Badge className="text-xs bg-muted/50 text-muted-foreground">
                    +{study.stack.length - 4} more
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
