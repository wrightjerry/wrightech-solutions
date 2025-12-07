"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FileText,
  TrendingUp,
  Users,
  Award,
  Clock,
  ArrowRight,
} from "lucide-react";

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

const industries = [
  "All Industries",
  "Finance/Forex",
  "Business Consulting",
  "Legal/Investigation Services",
];

const services = [
  "All Services",
  "AI Chatbots",
  "Full-Stack Development",
  "Automation",
  "Multi-Agent Systems",
  "AI Integration",
  "Cloud Architecture",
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
    images: ["/case-study-hqls.jpg"],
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
    images: ["/case-study-kefford.jpg"],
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
    images: ["/case-study-cfi.jpg"],
  },
];

export function CaseStudiesPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries");
  const [selectedService, setSelectedService] = useState("All Services");

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Filter case studies based on selected filters
  const filteredCaseStudies = caseStudies.filter((study) => {
    const industryMatch =
      selectedIndustry === "All Industries" ||
      study.industry === selectedIndustry;
    const serviceMatch =
      selectedService === "All Services" ||
      study.services.includes(selectedService);
    return industryMatch && serviceMatch;
  });

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[80vh] flex items-center">
        <div className="absolute inset-0 gradient-hero animate-gradient opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_30%,rgba(21,128,61,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(132,204,22,0.1),transparent_50%)]" />

        {/* Interactive cursor glow */}
        <div
          className="pointer-events-none fixed inset-0 z-30 transition duration-300"
          style={{
            background: `radial-gradient(400px at ${mousePosition.x}px ${mousePosition.y}px, rgba(21,128,61,0.08), transparent 80%)`,
          }}
        />

        <div className="container relative z-10 px-4">
          <div className="mx-auto max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-8 px-6 py-3 text-sm glass border-primary/20 bg-primary/10 text-primary animate-pulse-glow">
                <Award className="mr-2 h-4 w-4" />
                Real Results • Proven Success
              </Badge>
            </motion.div>

            <motion.h1
              className="mb-6 sm:mb-8 text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl px-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="block">Real Results from</span>
              <span className="gradient-primary bg-clip-text text-transparent">
                AI & Automation
              </span>
              <span className="block">Projects</span>
            </motion.h1>

            <motion.p
              className="mb-8 sm:mb-12 text-lg sm:text-xl md:text-2xl lg:text-3xl max-w-4xl mx-auto leading-relaxed px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Explore detailed case studies showcasing{" "}
              <span className="text-primary font-semibold">measurable ROI</span>
              ,{" "}
              <span className="text-primary font-semibold">
                technical implementations
              </span>
              , and{" "}
              <span className="text-primary font-semibold">
                business impact
              </span>{" "}
              across industries.
            </motion.p>

            <motion.div
              className="grid grid-cols-1 gap-8 sm:grid-cols-3 mt-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="group relative overflow-hidden rounded-3xl glass p-8 hover:shadow-premium transition-all duration-500"
                  whileHover={{ scale: 1.02, y: -4 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300 mx-auto mb-4">
                      <stat.icon
                        className={`h-8 w-8 ${stat.color} group-hover:scale-110 transition-transform duration-300`}
                      />
                    </div>
                    <div className="text-4xl font-bold text-primary mb-2">
                      {stat.value}
                    </div>
                    <div className="text-base text-muted-foreground font-medium">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Filter and Grid Section */}
      <section className="py-20 sm:py-32">
        <div className="container px-4">
          {/* Filter */}
          <div className="mb-12 space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-2xl font-bold">Filter Case Studies</h2>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Select
                  value={selectedIndustry}
                  onValueChange={setSelectedIndustry}
                >
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Select Industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map((industry) => (
                      <SelectItem key={industry} value={industry}>
                        {industry}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select
                  value={selectedService}
                  onValueChange={setSelectedService}
                >
                  <SelectTrigger className="w-full sm:w-[200px]">
                    <SelectValue placeholder="Select Service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service} value={service}>
                        {service}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Active Filters */}
            {(selectedIndustry !== "All Industries" ||
              selectedService !== "All Services") && (
              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-muted-foreground">
                  Active filters:
                </span>
                {selectedIndustry !== "All Industries" && (
                  <Badge
                    variant="secondary"
                    className="cursor-pointer"
                    onClick={() => setSelectedIndustry("All Industries")}
                  >
                    {selectedIndustry} ×
                  </Badge>
                )}
                {selectedService !== "All Services" && (
                  <Badge
                    variant="secondary"
                    className="cursor-pointer"
                    onClick={() => setSelectedService("All Services")}
                  >
                    {selectedService} ×
                  </Badge>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 px-2 text-xs"
                  onClick={() => {
                    setSelectedIndustry("All Industries");
                    setSelectedService("All Services");
                  }}
                >
                  Clear all
                </Button>
              </div>
            )}
          </div>

          {/* Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredCaseStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
              >
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="block h-full"
                >
                  <Card className="group relative overflow-hidden h-full glass border-primary/10 hover:border-primary/30 transition-all duration-500 hover:shadow-premium-lg cursor-pointer">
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
                        {study.results
                          .slice(0, 3)
                          .map((result, resultIndex) => (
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

                      {/* View Case Study Button */}
                      <div className="pt-2">
                        <Button
                          variant="outline"
                          className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"
                        >
                          View Full Case Study
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* No Results Message */}
          {filteredCaseStudies.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground mb-4">
                No case studies match your filters
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedIndustry("All Industries");
                  setSelectedService("All Services");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
