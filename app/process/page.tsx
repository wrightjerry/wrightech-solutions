import type { Metadata } from "next"
import { ProcessHero } from "@/components/process/process-hero"
import { ProcessTimeline } from "@/components/process/process-timeline"
import { ProcessSecurity } from "@/components/process/process-security"
import { ProcessCTA } from "@/components/process/process-cta"

export const metadata: Metadata = {
  title: "Development Process | How We Build AI & Automation Solutions | WRIGHTECH SOLUTIONS",
  description:
    "Learn about our proven 5-step development process for AI chatbots, full-stack applications, and automation systems. From discovery to deployment with security and compliance built-in.",
  keywords: ["Development Process", "Project Management", "AI Development", "Security", "Compliance"],
}

export default function ProcessPage() {
  return (
    <div className="flex flex-col">
      <ProcessHero />
      <ProcessTimeline />
      <ProcessSecurity />
      <ProcessCTA />
    </div>
  )
}
