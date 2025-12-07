import type { Metadata } from "next"
import { CaseStudiesPage } from "@/components/case-studies/case-studies-page"

export const metadata: Metadata = {
  title: "Case Studies | Real AI & Automation Results | WRIGHTECH SOLUTIONS",
  description:
    "Explore real-world case studies showcasing AI chatbots, full-stack development, and automation projects with measurable ROI and business impact.",
  keywords: ["Case Studies", "AI Results", "Automation ROI", "Client Success Stories", "Project Portfolio"],
}

export default function Page() {
  return <CaseStudiesPage />
}
