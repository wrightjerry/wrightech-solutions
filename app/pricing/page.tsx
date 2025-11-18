import type { Metadata } from "next"
import { PricingHero } from "@/components/pricing/pricing-hero"
import { PricingPackages } from "@/components/pricing/pricing-packages"
import { PricingFAQ } from "@/components/pricing/pricing-faq"
import { PricingCTA } from "@/components/pricing/pricing-cta"

export const metadata: Metadata = {
  title: "Pricing | AI Chatbots, Full-Stack Development & Automation | WRIGHTECH SOLUTIONS",
  description:
    "Transparent pricing for AI chatbots, full-stack development, and automation projects. Choose from Starter, Growth, or Enterprise packages, or get a custom proposal.",
  keywords: ["Pricing", "AI Development Cost", "Automation Pricing", "Full-Stack Development", "Custom Proposals"],
}

export default function PricingPage() {
  return (
    <div className="flex flex-col">
      <PricingHero />
      <PricingPackages />
      <PricingFAQ />
      <PricingCTA />
    </div>
  )
}
