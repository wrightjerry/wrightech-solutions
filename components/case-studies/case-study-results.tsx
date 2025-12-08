import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp } from "lucide-react"

interface CaseStudyResultsProps {
  results: {
    metric: string
    value: string
    description?: string
  }[]
}

export function CaseStudyResults({ results }: CaseStudyResultsProps) {
  return (
    <section className="py-12 sm:py-16 bg-muted/30">
      <div className="container px-4">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Measurable Results</h2>
            <p className="text-lg text-muted-foreground">Key performance indicators and business impact</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {results.map((result, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 mb-4">
                    <TrendingUp className="h-8 w-8 text-accent" />
                  </div>
                  <div className="text-3xl font-bold text-accent mb-2">{result.value}</div>
                  <CardTitle className="text-lg">{result.metric}</CardTitle>
                </CardHeader>
                {result.description && (
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{result.description}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
