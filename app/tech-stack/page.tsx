import type { Metadata } from "next"
import { TechStackHero } from "@/components/tech-stack/tech-stack-hero"
import { TechStackGrid } from "@/components/tech-stack/tech-stack-grid"
import { TechStackCTA } from "@/components/tech-stack/tech-stack-cta"

export const metadata: Metadata = {
  title: "Technology Stack | AI, Full-Stack & Automation Tools | WRIGHTECH SOLUTIONS",
  description:
    "Explore the cutting-edge technologies we use: AI frameworks (LangGraph, LangChain), databases (Pinecone, PostgreSQL), cloud platforms (AWS, Azure), and automation tools (n8n, Zapier).",
  keywords: [
    "Technology Stack",
    "AI Frameworks",
    "LangGraph",
    "LangChain",
    "Cloud Platforms",
    "Automation Tools",
    "Development Tools",
  ],
}

export default function TechStackPage() {
  return (
    <div className="flex flex-col">
      <TechStackHero />
      <TechStackGrid />
      <TechStackCTA />
    </div>
  )
}
