import type { Metadata } from "next";
import { AboutCTA } from "@/components/about/about-cta";
import { AboutExpertise } from "@/components/about/about-expertise";
import { AboutHero } from "@/components/about/about-hero";
import { AboutValues } from "@/components/about/about-values";

export const metadata: Metadata = {
  title: "About | AI Engineer & Automation Expert | WRIGHTECH SOLUTIONS",
  description:
    "Meet the AI engineer behind WRIGHTECH SOLUTIONS. Specializing in LangGraph, full-stack development, and n8n automation with a focus on measurable business results.",
  keywords: [
    "About",
    "AI Engineer",
    "Automation Expert",
    "LangGraph",
    "Full-Stack Developer",
    "Business Results",
  ],
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutExpertise />
      <AboutValues />
      <AboutCTA />
    </>
  );
}
