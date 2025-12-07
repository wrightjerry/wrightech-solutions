"use client";

import { Badge } from "@/components/ui/badge";
import { DollarSign, Shield, Clock, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const stats = [
  {
    icon: CheckCircle,
    value: "100%",
    label: "Transparent Pricing",
    color: "text-green-600",
  },
  { icon: Shield, value: "0", label: "Hidden Fees", color: "text-blue-600" },
  {
    icon: Clock,
    value: "30",
    label: "Day Support Included",
    color: "text-purple-600",
  },
];

export function PricingHero() {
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
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(21,128,61,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(132,204,22,0.1),transparent_50%)]" />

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
              <DollarSign className="mr-2 h-4 w-4" />
              Transparent Pricing • No Surprises
            </Badge>
          </motion.div>

          <motion.h1
            className="mb-6 sm:mb-8 text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="gradient-primary bg-clip-text text-transparent">
              Transparent,
            </span>
            <span className="block">Value-Driven Pricing</span>
          </motion.h1>

          <motion.p
            className="mb-8 sm:mb-12 text-lg sm:text-xl md:text-2xl lg:text-3xl max-w-4xl mx-auto leading-relaxed px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Choose the package that fits your needs, or get a{" "}
            <span className="text-primary font-semibold">custom proposal</span>{" "}
            for complex projects. All packages include discovery, development,
            testing, and deployment.
          </motion.p>

          <motion.div
            className="grid grid-cols-1 gap-6 sm:gap-8 sm:grid-cols-3 mt-12 sm:mt-16 px-4"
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
  );
}
