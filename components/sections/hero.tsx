"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Users,
  Zap,
  Sparkles,
  Brain,
  Bot,
  Rocket,
  BarChart,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const trustLogos = [
  { name: "CFI", src: "/CFI.png" },
  { name: "Kefford Consulting", src: "/keffordconsult.png" },
  { name: "Purple Ghost AI", src: "/purpleghost.png" },
  { name: "CAPITALINGO", src: "/capitalingo.png" },
  { name: "ASK A FISH", src: "/askafish.png" },
];

const stats = [
  {
    icon: TrendingUp,
    label: "Average MRR Growth",
    value: "240%",
    color: "text-green-600",
  },
  {
    icon: Users,
    label: "Churn Reduction",
    value: "62%",
    color: "text-blue-600",
  },
  {
    icon: Zap,
    label: "Faster Time-to-Value",
    value: "3x",
    color: "text-purple-600",
  },
];

const floatingElements = [
  { icon: Rocket, delay: 0, x: "10%", y: "20%" },
  { icon: BarChart, delay: 1, x: "85%", y: "15%" },
  { icon: Sparkles, delay: 2, x: "15%", y: "70%" },
  { icon: Brain, delay: 1.5, x: "80%", y: "75%" },
];

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative overflow-hidden min-h-screen flex items-center">
      <div className="absolute inset-0 gradient-hero animate-gradient opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(21,128,61,0.1),transparent_70%)]" />

      {/* Floating background elements */}
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute opacity-10 hidden sm:block"
          style={{ left: element.x, top: element.y }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 6,
            delay: element.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <element.icon className="h-12 w-12 sm:h-16 sm:w-16 text-primary" />
        </motion.div>
      ))}

      {/* Interactive cursor glow */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition duration-300 hidden md:block"
        style={{
          background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(21,128,61,0.05), transparent 80%)`,
        }}
      />

      <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <Badge
              variant="secondary"
              className="mb-6 sm:mb-8 px-3 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm glass border-primary/20 inline-flex items-center justify-center text-center max-w-full"
            >
              <CheckCircle className="mr-1.5 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
              <span className="hidden sm:inline">
                Available for New SaaS Projects • Enterprise-Grade Solutions
              </span>
              <span className="sm:hidden text-center">
                Available for New Projects
              </span>
            </Badge>
          </motion.div>

          <motion.h1
            className="mb-4 sm:mb-6 text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="block">SaaS Solutions That</span>
            <span className="block">Scale & Convert</span>
            <span className="block gradient-primary bg-clip-text text-transparent animate-gradient">
              Drive Revenue Growth
            </span>
            <span className="block text-base sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl mt-2 sm:mt-3 md:mt-4 text-muted-foreground">
              Reduce Churn • Accelerate Onboarding • Maximize LTV
            </span>
          </motion.h1>

          <motion.p
            className="mb-8 sm:mb-12 text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            We build{" "}
            <span className="text-primary font-semibold">
              AI-powered SaaS platforms
            </span>
            ,{" "}
            <span className="text-primary font-semibold">
              customer success automation
            </span>
            , and{" "}
            <span className="text-primary font-semibold">
              revenue-driving integrations
            </span>{" "}
            that reduce churn, accelerate onboarding, and maximize lifetime
            value.
          </motion.p>

          <motion.div
            className="mb-8 sm:mb-12 md:mb-16 flex flex-col gap-3 sm:gap-4 sm:flex-row sm:justify-center px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button
              asChild
              size="lg"
              className="text-sm sm:text-base md:text-lg px-6 sm:px-8 py-5 sm:py-6 gradient-primary hover:shadow-premium-lg transition-all duration-300 animate-pulse-glow w-full sm:w-auto"
            >
              <Link href="/contact">
                <span className="hidden lg:inline">
                  Schedule SaaS Strategy Session
                </span>
                <span className="lg:hidden">Start Strategy Session</span>
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-sm sm:text-base md:text-lg px-6 sm:px-8 py-5 sm:py-6 glass border-primary/30 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 bg-transparent w-full sm:w-auto"
            >
              <Link href="/case-studies">View SaaS Case Studies</Link>
            </Button>
          </motion.div>

          <motion.div
            className="mb-12 sm:mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <p className="mb-4 sm:mb-6 md:mb-8 text-xs sm:text-sm md:text-base text-muted-foreground font-medium px-4">
              Trusted by scaling SaaS companies worldwide
            </p>
            <div className="flex justify-center items-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 overflow-x-auto px-4 pb-2 scrollbar-hide snap-x snap-mandatory">
              {trustLogos.map((logo, index) => (
                <motion.div
                  key={index}
                  className="flex h-14 w-28 sm:h-16 sm:w-32 md:h-20 md:w-40 flex-shrink-0 items-center justify-center rounded-lg sm:rounded-xl glass border-primary/10 hover:border-primary/30 transition-all duration-300 p-2 sm:p-3 md:p-4 snap-center"
                  whileHover={{ scale: 1.05, y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                >
                  <Image
                    src={logo.src}
                    alt={`${logo.name} logo`}
                    width={140}
                    height={70}
                    className="object-contain max-w-full max-h-full opacity-70 hover:opacity-100 transition-opacity duration-300"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8 px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl glass p-6 sm:p-8 hover:shadow-premium transition-all duration-500"
                whileHover={{ scale: 1.02, y: -4 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 + index * 0.1 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 flex flex-col items-center space-y-3 sm:space-y-4">
                  <div className="flex h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 items-center justify-center rounded-xl sm:rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                    <stat.icon
                      className={`h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 ${stat.color} group-hover:scale-110 transition-transform duration-300`}
                    />
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-sm sm:text-base text-muted-foreground font-medium text-center">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
