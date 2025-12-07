"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface ServiceHeroProps {
  title: string;
  subtitle: string;
  description: string;
}

export function ServiceHero({
  title,
  subtitle,
  description,
}: ServiceHeroProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative overflow-hidden min-h-[80vh] flex items-center">
      <div className="absolute inset-0 gradient-hero animate-gradient opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(21,128,61,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(132,204,22,0.1),transparent_50%)]" />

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
              <CheckCircle className="mr-2 h-4 w-4" />
              Expert Service • Premium Solutions
            </Badge>
          </motion.div>

          <motion.h1
            className="mb-6 sm:mb-8 text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {title.split(" ").map((word, index) => (
              <span
                key={index}
                className={
                  word.includes("AI") ||
                  word.includes("Multi-Agent") ||
                  word.includes("Results")
                    ? "gradient-primary bg-clip-text text-transparent"
                    : ""
                }
              >
                {word}{" "}
              </span>
            ))}
          </motion.h1>

          <motion.p
            className="mb-6 sm:mb-8 text-lg sm:text-xl md:text-2xl lg:text-3xl max-w-4xl mx-auto leading-relaxed px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {subtitle}
          </motion.p>

          <motion.p
            className="mb-8 sm:mb-12 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {description}
          </motion.p>

          <motion.div
            className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:justify-center px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button
              asChild
              size="lg"
              className="text-base sm:text-lg md:text-xl px-6 sm:px-10 md:px-12 py-5 sm:py-6 md:py-8 gradient-primary hover:shadow-premium-lg transition-all duration-300 animate-pulse-glow w-full sm:w-auto"
            >
              <Link href="/contact">
                Get Started Today
                <ArrowRight className="ml-2 sm:ml-3 h-5 w-5 sm:h-6 sm:w-6" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-base sm:text-lg md:text-xl px-6 sm:px-10 md:px-12 py-5 sm:py-6 md:py-8 glass border-primary/30 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 bg-transparent w-full sm:w-auto"
            >
              <Link href="/case-studies">View Case Studies</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
