import { Hero } from "@/components/sections/hero"
import { ValuePillars } from "@/components/sections/value-pillars"
import { CaseStudies } from "@/components/sections/case-studies"
import { Testimonials } from "@/components/sections/testimonials"
import { FAQ } from "@/components/sections/faq"
import { FinalCTA } from "@/components/sections/final-cta"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <ValuePillars />
      <CaseStudies />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </div>
  )
}
