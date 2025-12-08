"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, TrendingUp, Users, Clock, ArrowRight } from "lucide-react";

const stats = [
  {
    icon: FileText,
    value: "3",
    label: "Featured Projects",
    color: "text-blue-600",
  },
  {
    icon: TrendingUp,
    value: "135%+",
    label: "Average Revenue Growth",
    color: "text-green-600",
  },
  {
    icon: Users,
    value: "3",
    label: "Industries Transformed",
    color: "text-purple-600",
  },
];

// Real case studies from completed projects
const caseStudies = [
  {
    slug: "hqls-translation-platform",
    title: "AI-Powered Financial Translation Platform",
    summary:
      "Proprietary AI translation platform for 20-year financial translation agency, reducing costs by 70% while maintaining 96% accuracy and enabling competitive pricing against AI-only services.",
    industry: "Finance/Forex",
    services: [
      "Full-Stack Development",
      "AI Integration",
      "Cloud Architecture",
    ],
    stack: [
      "React",
      "TypeScript",
      "MongoDB",
      "DeepL API",
      "OpenAI",
      "Cloudinary",
    ],
    timeline: "10 weeks",
    results: [
      { metric: "Cost Reduction", value: "70%" },
      { metric: "Turnaround Time", value: "85% faster" },
      { metric: "Quality Score", value: "96%" },
    ],
    images: ["/case-study-hqls.png"],
  },
  {
    slug: "kefford-consulting-act-bot",
    title: "AI Chatbot Consulting Platform - Kefford Playbooks",
    summary:
      "Built 'A.C.T.' AI chatbot delivering personalized business consulting playbooks in 10 minutes, automating $1,500-$4,000 sales with 60%+ conversion rates and 20-30% ROI guarantees.",
    industry: "Business Consulting",
    services: [
      "AI Chatbots",
      "Full-Stack Development",
      "Automation",
      "Multi-Agent Systems",
    ],
    stack: [
      "Wix",
      "Chatfuel",
      "Google Docs API",
      "Stripe",
      "OpenAI GPT-4",
      "Zapier",
    ],
    timeline: "8 weeks",
    results: [
      { metric: "Automation", value: "100%" },
      { metric: "Conversion Rate", value: "60%+" },
      { metric: "Time to Delivery", value: "10 min" },
    ],
    images: ["/case-study-kefford.png"],
  },
  {
    slug: "case-flow-investigator",
    title: "Case Flow Investigator - AI Investigation Platform",
    summary:
      "Revolutionary AI platform for private investigators with 4-minute report generation from raw notes, RAG-powered analysis, and Agentic AI Assistant—reducing report writing time by 90%.",
    industry: "Legal/Investigation Services",
    services: [
      "Full-Stack Development",
      "AI Integration",
      "Multi-Agent Systems",
      "Cloud Architecture",
    ],
    stack: ["React", "Node.js", "MongoDB", "OpenAI GPT-5", "RAG", "AWS"],
    timeline: "16 weeks",
    results: [
      { metric: "Report Time", value: "90% reduction" },
      { metric: "Billable Hours", value: "+156%" },
      { metric: "Case Throughput", value: "+180%" },
    ],
    images: ["/case-study-cfi.png"],
  },
];

export function CaseStudiesPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      {/* Hero Section */}
      <section className="relative pt-6 pb-8 sm:pt-12 sm:pb-12 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/10 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-accent/5 rounded-full blur-3xl opacity-30" />
        </div>

        {/* Interactive cursor glow */}
        <div
          className="pointer-events-none fixed inset-0 z-30 transition duration-300 hidden md:block"
          style={{
            background: `radial-gradient(400px at ${mousePosition.x}px ${mousePosition.y}px, rgba(21,128,61,0.08), transparent 80%)`,
          }}
        />

        <div className="container px-4 mx-auto text-center max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge
              variant="outline"
              className="mb-6 px-4 py-1.5 text-sm border-primary/20 bg-primary/5 text-primary rounded-full"
            >
              Our Work
            </Badge>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
              Transforming Businesses with <br className="hidden sm:block" />
              <span className="text-primary">Intelligent Solutions</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore how we help companies reduce churn, automate workflows,
              and scale revenue through custom AI and software development.
            </p>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 max-w-3xl mx-auto"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-4 rounded-2xl bg-background/50 border border-border/50 backdrop-blur-sm"
              >
                <div className="text-3xl font-bold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-12 sm:py-16 container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group relative flex flex-col h-full"
            >
              <Link
                href={`/case-studies/${study.slug}`}
                className="flex flex-col h-full"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border/50 bg-muted">
                  {/* Image Placeholder or Actual Image */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 group-hover:scale-105 transition-transform duration-500" />
                  {study.images && study.images[0] && (
                    <div className="absolute inset-0">
                      <div
                        className={`w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110`}
                        style={{ backgroundImage: `url(${study.images[0]})` }}
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                    </div>
                  )}

                  <div className="absolute top-4 left-4">
                    <Badge className="bg-background/90 text-foreground backdrop-blur-sm border-none shadow-sm hover:bg-background">
                      {study.industry}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-col flex-1 pt-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{study.timeline}</span>
                  </div>

                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                    {study.title}
                  </h3>

                  <p className="text-muted-foreground line-clamp-3 mb-4 flex-1">
                    {study.summary}
                  </p>

                  {/* Key Result Highlight */}
                  <div className="mb-4 p-4 rounded-xl bg-primary/5 border border-primary/10 group-hover:border-primary/20 transition-colors">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-primary">
                        {study.results[0].value}
                      </span>
                      <span className="text-sm font-medium text-muted-foreground">
                        {study.results[0].metric}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center text-sm font-semibold text-primary mt-auto">
                    Read Case Study
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
