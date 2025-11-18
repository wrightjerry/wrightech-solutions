import { Badge } from "@/components/ui/badge"

interface ServiceTechProps {
  title: string
  categories: {
    name: string
    technologies: string[]
  }[]
}

export function ServiceTech({ title, categories }: ServiceTechProps) {
  return (
    <section className="py-20 sm:py-32">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">{title}</h2>
          <p className="text-lg text-muted-foreground">Modern tools and frameworks for robust, scalable solutions</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <div key={index} className="space-y-4">
              <h3 className="font-heading text-lg font-semibold text-center">{category.name}</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {category.technologies.map((tech, techIndex) => (
                  <Badge key={techIndex} variant="secondary" className="text-sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
