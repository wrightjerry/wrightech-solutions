"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap } from "lucide-react"
import { motion } from "framer-motion"

interface ServiceCapabilitiesProps {
  title: string
  capabilities: {
    category: string
    items: string[]
  }[]
}

export function ServiceCapabilities({ title, capabilities }: ServiceCapabilitiesProps) {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-muted/30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="container relative z-10 px-4">
        <motion.div
          className="mx-auto max-w-3xl text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Badge className="mb-6 px-4 py-2 bg-primary/10 text-primary border-primary/20">
            <Zap className="mr-2 h-4 w-4" />
            Technical Capabilities
          </Badge>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl mb-6">
            {title.split(" ").map((word, index) => (
              <span
                key={index}
                className={
                  word.includes("AI") || word.includes("Capabilities") || word.includes("Technology")
                    ? "gradient-primary bg-clip-text text-transparent"
                    : ""
                }
              >
                {word}{" "}
              </span>
            ))}
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Comprehensive expertise across all aspects of the technology stack and implementation process
          </p>
        </motion.div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
            >
              <Card className="group relative overflow-hidden h-full glass border-primary/10 hover:border-primary/30 transition-all duration-500 hover:shadow-premium-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <CardHeader className="relative z-10">
                  <CardTitle className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors duration-300">
                    {capability.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <ul className="space-y-3">
                    {capability.items.map((item, itemIndex) => (
                      <motion.li
                        key={itemIndex}
                        className="flex items-start text-base text-muted-foreground"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: itemIndex * 0.05 }}
                        viewport={{ once: true }}
                      >
                        <div className="mr-3 mt-2 h-2 w-2 rounded-full bg-primary animate-pulse flex-shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
