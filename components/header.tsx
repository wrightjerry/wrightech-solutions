"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  {
    title: "SaaS Platform Development",
    href: "/services/saas-platform",
    description: "Multi-tenant SaaS applications with subscription management",
  },
  {
    title: "Customer Success Automation",
    href: "/services/customer-success",
    description: "Reduce churn with health scoring and automated workflows",
  },
  {
    title: "SaaS Integrations",
    href: "/services/integrations",
    description: "Native integrations and marketplace presence",
  },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-background/95 transition-all duration-300",
        isScrolled
          ? "shadow-premium backdrop-blur-md supports-[backdrop-filter]:bg-background/80"
          : "backdrop-blur supports-[backdrop-filter]:bg-background/60"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container flex h-16 items-center justify-between">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-primary transition-colors hover:text-primary/80"
          >
            <Image
              src="/wrightech.png"
              alt="Wrightech Solutions"
              width={250}
              height={62}
              className="h-auto w-auto max-h-8 sm:max-h-10 md:max-h-12"
              priority
            />
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="hover-lift">
                Services
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <motion.ul
                  className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {services.map((service, index) => (
                    <motion.li
                      key={service.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <NavigationMenuLink asChild>
                        <Link
                          href={service.href}
                          className={cn(
                            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-all duration-300 hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground hover-lift"
                          )}
                        >
                          <div className="text-sm font-medium leading-none">
                            {service.title}
                          </div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            {service.description}
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </motion.li>
                  ))}
                </motion.ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            {[
              { href: "/case-studies", label: "Case Studies" },
              { href: "/process", label: "Process" },
              { href: "/tech-stack", label: "Tech Stack" },
              { href: "/pricing", label: "Pricing" },
              { href: "/about", label: "About" },
            ].map((item, index) => (
              <NavigationMenuItem key={item.href}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link href={item.href} legacyBehavior passHref>
                    <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                      {item.label}
                    </NavigationMenuLink>
                  </Link>
                </motion.div>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center space-x-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <Button
              asChild
              className="hidden md:inline-flex magnetic-button gradient-primary animate-pulse-glow"
            >
              <Link href="/contact">Book a Discovery Call</Link>
            </Button>
          </motion.div>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </motion.div>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <AnimatePresence>
                <motion.nav
                  className="flex flex-col space-y-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link
                    href="/"
                    className="font-heading text-lg font-bold"
                    onClick={() => setIsOpen(false)}
                  >
                    <Image
                      src="/wrightech.png"
                      alt="Wrightech Solutions"
                      width={220}
                      height={55}
                      className="h-auto w-auto max-h-11"
                    />
                  </Link>
                  <div className="space-y-2">
                    <div className="font-medium">Services</div>
                    {services.map((service) => (
                      <Link
                        key={service.title}
                        href={service.href}
                        className="block pl-4 text-sm text-muted-foreground hover:text-foreground"
                        onClick={() => setIsOpen(false)}
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/case-studies"
                    className="text-sm hover:text-accent"
                    onClick={() => setIsOpen(false)}
                  >
                    Case Studies
                  </Link>
                  <Link
                    href="/process"
                    className="text-sm hover:text-accent"
                    onClick={() => setIsOpen(false)}
                  >
                    Process
                  </Link>
                  <Link
                    href="/tech-stack"
                    className="text-sm hover:text-accent"
                    onClick={() => setIsOpen(false)}
                  >
                    Tech Stack
                  </Link>
                  <Link
                    href="/pricing"
                    className="text-sm hover:text-accent"
                    onClick={() => setIsOpen(false)}
                  >
                    Pricing
                  </Link>
                  <Link
                    href="/about"
                    className="text-sm hover:text-accent"
                    onClick={() => setIsOpen(false)}
                  >
                    About
                  </Link>
                  <Button asChild className="mt-4">
                    <Link href="/contact" onClick={() => setIsOpen(false)}>
                      Book a Discovery Call
                    </Link>
                  </Button>
                </motion.nav>
              </AnimatePresence>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
