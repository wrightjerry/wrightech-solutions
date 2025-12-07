"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
      <div className="container flex h-14 sm:h-16 items-center justify-between px-4 sm:px-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg px-2 sm:px-3 py-2 text-primary transition-colors hover:text-primary/80"
          >
            <Image
              src="/wrightech.png"
              alt="Wrightech Solutions"
              width={250}
              height={62}
              className="h-auto w-auto max-h-7 sm:max-h-8 md:max-h-10 lg:max-h-12"
              priority
            />
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden lg:flex">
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

        <div className="flex items-center space-x-2 sm:space-x-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden sm:block"
          >
            <Button
              asChild
              size="sm"
              className="gradient-primary text-xs sm:text-sm px-3 sm:px-4 py-2"
            >
              <Link href="/contact">
                <span className="hidden md:inline">Book a Discovery Call</span>
                <span className="md:hidden">Contact</span>
              </Link>
            </Button>
          </motion.div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 sm:h-10 sm:w-10"
              >
                <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-80 px-0 pt-10">
              <div className="flex h-full flex-col">
                <div className="flex-1 overflow-y-auto px-4 sm:px-6">
                  <nav className="flex flex-col gap-3">
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="services" className="border-b-0">
                        <AccordionTrigger className="px-3 py-2 text-sm font-medium sm:px-4 sm:py-3 sm:text-base hover:no-underline hover:bg-accent rounded-lg">
                          Services
                        </AccordionTrigger>
                        <AccordionContent className="pt-2">
                          <div className="space-y-2">
                            {services.map((service) => (
                              <Link
                                key={service.href}
                                href={service.href}
                                onClick={() => setIsOpen(false)}
                                className="block rounded-lg px-3 py-2 pl-8 sm:px-4 sm:py-3 text-sm transition-colors hover:bg-accent sm:text-base"
                              >
                                <div className="font-medium">
                                  {service.title}
                                </div>
                                <p className="text-muted-foreground line-clamp-2 text-xs sm:text-sm">
                                  {service.description}
                                </p>
                              </Link>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>

                    {[
                      { href: "/case-studies", label: "Case Studies" },
                      { href: "/process", label: "Process" },
                      { href: "/tech-stack", label: "Tech Stack" },
                      { href: "/pricing", label: "Pricing" },
                      { href: "/about", label: "About" },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm font-medium sm:px-4 sm:py-3 sm:text-base transition-colors hover:bg-accent"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </div>

                <div className="mt-auto border-t p-4 sm:p-6">
                  <Button
                    asChild
                    className="w-full gradient-primary py-5 text-sm sm:py-6 sm:text-base"
                  >
                    <Link href="/contact" onClick={() => setIsOpen(false)}>
                      Get Started
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
