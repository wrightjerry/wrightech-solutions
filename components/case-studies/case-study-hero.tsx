import { Badge } from "@/components/ui/badge"
import { Clock, Users, TrendingUp } from "lucide-react"
import type { CaseStudy } from "@/components/sections/case-studies"

interface CaseStudyHeroProps {
  caseStudy: CaseStudy
}

export function CaseStudyHero({ caseStudy }: CaseStudyHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 sm:py-32">
      <div className="container px-4">
        <div className="mx-auto max-w-4xl">
          {/* Breadcrumb */}
          <div className="mb-6 flex items-center space-x-2 text-sm text-muted-foreground">
            <span>Case Studies</span>
            <span>/</span>
            <span>{caseStudy.industry}</span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <div className="mb-4 flex flex-wrap gap-2">
              <Badge variant="secondary">{caseStudy.industry}</Badge>
              {caseStudy.services.map((service, index) => (
                <Badge key={index} variant="outline">
                  {service}
                </Badge>
              ))}
            </div>
            <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">{caseStudy.title}</h1>
            <p className="text-xl text-muted-foreground">{caseStudy.summary}</p>
          </div>

          {/* Meta Info */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-8">
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                <Clock className="h-5 w-5 text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Timeline</div>
                <div className="font-medium">{caseStudy.timeline}</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                <Users className="h-5 w-5 text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Industry</div>
                <div className="font-medium">{caseStudy.industry}</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                <TrendingUp className="h-5 w-5 text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Key Results</div>
                <div className="font-medium">{caseStudy.results[0]?.value || "Significant Impact"}</div>
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <div className="mb-3 text-sm font-medium text-muted-foreground">Technology Stack</div>
            <div className="flex flex-wrap gap-2">
              {caseStudy.stack.map((tech, index) => (
                <Badge key={index} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
