import type { Metadata } from "next"
import { CaseStudiesHero } from "@/components/case-studies/case-studies-hero"
import { CaseStudiesFilter } from "@/components/case-studies/case-studies-filter"
import { CaseStudiesGrid } from "@/components/case-studies/case-studies-grid"

export const metadata: Metadata = {
  title: "Case Studies | Real AI & Automation Results | WRIGHTECH SOLUTIONS",
  description:
    "Explore real-world case studies showcasing AI chatbots, full-stack development, and automation projects with measurable ROI and business impact.",
  keywords: ["Case Studies", "AI Results", "Automation ROI", "Client Success Stories", "Project Portfolio"],
}

export default function CaseStudiesPage() {
  return (
    <div className="flex flex-col">
      <CaseStudiesHero />
      <section className="py-20 sm:py-32">
        <div className="container px-4">
          <CaseStudiesFilter />
          <CaseStudiesGrid />
        </div>
      </section>
    </div>
  )
}
