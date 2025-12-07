"use client";

import type React from "react";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Linkedin, Twitter, Github, Mail, Send, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    setIsSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t bg-muted/50 relative overflow-hidden">
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/10 rounded-full hidden sm:block"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 30}%`,
            }}
            animate={{
              y: [-5, 5, -5],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="container px-4 sm:px-6 py-8 sm:py-12 lg:py-16 relative z-10">
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <motion.div
            className="space-y-4 text-center sm:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
              className="flex justify-center sm:justify-start"
            >
              <Image
                src="/wrightech.png"
                alt="Wrightech Solutions"
                width={180}
                height={45}
                className="h-auto w-auto max-h-8 sm:max-h-10"
              />
            </motion.div>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xs mx-auto sm:mx-0">
              AI Chatbots, Full-Stack Apps & Automation Systems That Drive ROI
            </p>
            <div className="flex space-x-3 sm:space-x-4 justify-center sm:justify-start">
              {[
                {
                  icon: Linkedin,
                  href: "https://linkedin.com",
                  label: "LinkedIn",
                  color: "hover:text-blue-600",
                },
                {
                  icon: Twitter,
                  href: "https://twitter.com",
                  label: "Twitter",
                  color: "hover:text-blue-400",
                },
                {
                  icon: Github,
                  href: "https://github.com",
                  label: "GitHub",
                  color: "hover:text-gray-600",
                },
                {
                  icon: Mail,
                  href: "mailto:support@wrightech.io",
                  label: "Email",
                  color: "hover:text-primary",
                },
              ].map((social, index) => (
                <motion.div
                  key={social.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    asChild
                    className={`transition-all duration-300 ${social.color} h-8 w-8 sm:h-9 sm:w-9`}
                  >
                    <Link href={social.href} aria-label={social.label}>
                      <social.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </Link>
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            className="space-y-3 sm:space-y-4 text-center sm:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-heading text-xs sm:text-sm font-semibold">
              Services
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              {[
                {
                  href: "/services/saas-platform",
                  label: "SaaS Platform Development",
                },
                {
                  href: "/services/customer-success",
                  label: "Customer Success Automation",
                },
                { href: "/services/integrations", label: "SaaS Integrations" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground hover:text-foreground transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            className="space-y-3 sm:space-y-4 text-center sm:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-heading text-xs sm:text-sm font-semibold">
              Company
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              {[
                { href: "/about", label: "About" },
                { href: "/case-studies", label: "Case Studies" },
                { href: "/process", label: "Process" },
                { href: "/tech-stack", label: "Tech Stack" },
                { href: "/pricing", label: "Pricing" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground hover:text-foreground transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            className="space-y-3 sm:space-y-4 text-center sm:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="font-heading text-xs sm:text-sm font-semibold">
              Stay Updated
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xs mx-auto sm:mx-0">
              Get the latest insights on AI and automation.
            </p>
            {!isSubscribed ? (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full text-xs sm:text-sm h-9 sm:h-10"
                />
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full gradient-primary text-xs sm:text-sm h-9 sm:h-10"
                >
                  {isLoading ? (
                    "Subscribing..."
                  ) : (
                    <>
                      <Sparkles className="mr-1.5 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                      Subscribe
                    </>
                  )}
                </Button>
              </form>
            ) : (
              <div className="glass-card p-3 sm:p-4 rounded-lg text-center">
                <p className="text-xs sm:text-sm text-primary font-medium flex items-center justify-center gap-2">
                  <Send className="h-3 w-3 sm:h-4 sm:w-4" />
                  Thanks for subscribing!
                </p>
              </div>
            )}
          </motion.div>
        </div>

        <motion.div
          className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
            <p className="order-2 sm:order-1">
              © {new Date().getFullYear()} Wrightech Solutions. All rights
              reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 order-1 sm:order-2">
              <Link
                href="/legal/privacy"
                className="hover:text-foreground transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/legal/terms"
                className="hover:text-foreground transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
