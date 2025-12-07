"use client";

import { Badge } from "@/components/ui/badge";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Bot,
  Code,
  Workflow,
  ArrowRight,
  Sparkles,
  Rocket,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";

const pillars = [
  {
    icon: Rocket,
    title: "SaaS Platform Development",
    description:
      "Multi-tenant SaaS applications with subscription management, analytics, and enterprise features",
    href: "/services/saas-platform",
    features: [
      "Multi-tenant architecture",
      "Subscription & billing",
      "User onboarding flows",
      "Analytics & reporting",
    ],
    gradient: "from-blue-500/10 to-purple-500/10",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-600",
  },
  {
    icon: Users,
    title: "Customer Success Automation",
    description:
      "Reduce churn and scale CS operations with AI-powered automation and health scoring",
    href: "/services/customer-success",
    features: [
      "Automated onboarding",
      "Health score tracking",
      "Churn prediction",
      "AI support chatbots",
    ],
    gradient: "from-green-500/10 to-emerald-500/10",
    iconBg: "bg-green-500/10",
    iconColor: "text-green-600",
  },
  {
    icon: Zap,
    title: "SaaS Integrations",
    description:
      "Native integrations and marketplace presence that customers demand",
    href: "/services/integrations",
    features: [
      "Native integrations",
      "Zapier/Make apps",
      "API development",
      "Webhook systems",
    ],
    gradient: "from-orange-500/10 to-red-500/10",
    iconBg: "bg-orange-500/10",
    iconColor: "text-orange-600",
  },
];

export function ValuePillars() {
  return (
    <section className="section-padding bg-gradient-to-b from-background via-muted/30 to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container relative z-10">
        <motion.div
          className="mx-auto max-w-3xl text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Badge className="mb-6 px-4 py-2 bg-primary/10 text-primary border-primary/20">
            <Sparkles className="mr-2 h-4 w-4" />
            Core Expertise Areas
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl mb-6">
            Three Pillars of
            <span className="gradient-primary bg-clip-text text-transparent">
              {" "}
              Excellence
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed sm:text-xl">
            The three core capabilities that reduce churn, accelerate growth,
            and maximize customer lifetime value for your SaaS
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              <Card className="group relative overflow-hidden border-2 border-primary/10 hover:border-primary/30 transition-all duration-500 h-full glass hover:shadow-premium-lg">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${pillar.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <CardHeader className="relative z-10 pb-4">
                  <motion.div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${pillar.iconBg} mb-6 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 5 }}
                  >
                    <pillar.icon className={`h-8 w-8 ${pillar.iconColor}`} />
                  </motion.div>
                  <CardTitle className="text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300 sm:text-2xl">
                    {pillar.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {pillar.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative z-10">
                  <ul className="space-y-3 mb-8">
                    {pillar.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        className="flex items-center text-sm text-muted-foreground"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: featureIndex * 0.1,
                        }}
                        viewport={{ once: true }}
                      >
                        <div className="mr-3 h-2 w-2 rounded-full bg-primary animate-pulse" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300 glass border-primary/20 text-sm py-5 bg-transparent sm:text-base sm:py-6"
                  >
                    <Link href={pillar.href}>
                      <span className="flex items-center justify-center">
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </span>
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
