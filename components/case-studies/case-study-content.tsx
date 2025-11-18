import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Lightbulb, CheckCircle } from "lucide-react"
import type { CaseStudy } from "@/components/sections/case-studies"

interface CaseStudyContentProps {
  caseStudy: CaseStudy
}

export function CaseStudyContent({ caseStudy }: CaseStudyContentProps) {
  return (
    <section className="py-20 sm:py-32">
      <div className="container px-4">
        <div className="mx-auto max-w-4xl space-y-12">
          {/* Problem */}
          <Card className="border-destructive/20">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                </div>
                <CardTitle className="text-2xl">The Challenge</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{caseStudy.problem}</p>
            </CardContent>
          </Card>

          {/* Approach */}
          <Card className="border-accent/20">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                  <Lightbulb className="h-5 w-5 text-accent" />
                </div>
                <CardTitle className="text-2xl">Our Approach</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{caseStudy.approach}</p>
            </CardContent>
          </Card>

          {/* Solution */}
          <Card className="border-green-500/20">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/10">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
                <CardTitle className="text-2xl">The Solution</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{caseStudy.solution}</p>
            </CardContent>
          </Card>

          {/* Additional Content */}
          {caseStudy.content && (
            <div className="prose prose-lg max-w-none">
              <div dangerouslySetInnerHTML={{ __html: caseStudy.content }} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
