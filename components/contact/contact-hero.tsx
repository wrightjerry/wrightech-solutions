"use client";

import { motion } from "framer-motion";
import { Sparkles, Clock, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function ContactHero() {
  return (
    <section className="relative py-16 overflow-hidden bg-gradient-to-br from-background via-primary/5 to-background">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge
            variant="secondary"
            className="mb-6 px-4 py-2 text-sm font-medium"
          >
            <Sparkles className="w-3 h-3 mr-2 inline" />
            Let's Build Something Great Together
          </Badge>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-primary bg-clip-text text-transparent">
            Get Started Today
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Share your project details and I'll respond with a custom proposal,
            timeline, and next steps within 24 hours.
          </p>

          <div className="flex flex-wrap gap-6 justify-center items-center">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="font-medium">Available for Projects</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-primary" />
              <span className="font-medium">24-Hour Response</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Shield className="w-4 h-4 text-primary" />
              <span className="font-medium">NDA Available</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
