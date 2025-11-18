"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, CheckCircle } from "lucide-react"
import { motion } from "framer-motion"

interface ProblemSolutionProps {
  problem: {
    title: string
    points: string[]
  }
  solution: {
    title: string
    points: string[]
  }
}

export function ProblemSolution({ problem, solution }: ProblemSolutionProps) {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-destructive/5 rounded-full blur-3xl animate-float" />
      <div
        className="absolute top-1/2 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "3s" }}
      />

      <div className="container relative z-10 px-4">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Problem */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
          >
            <Card className="group relative overflow-hidden h-full glass border-destructive/20 hover:border-destructive/40 transition-all duration-500 hover:shadow-premium-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <CardHeader className="relative z-10">
                <div className="flex items-center space-x-4 mb-6">
                  <motion.div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 group-hover:bg-destructive/20 transition-colors duration-300"
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <AlertTriangle className="h-8 w-8 text-destructive" />
                  </motion.div>
                  <CardTitle className="text-2xl font-bold group-hover:text-destructive transition-colors duration-300">
                    {problem.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ul className="space-y-4">
                  {problem.points.map((point, index) => (
                    <motion.li
                      key={index}
                      className="flex items-start space-x-4"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="mt-2 h-3 w-3 rounded-full bg-destructive/60 animate-pulse flex-shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          {/* Solution */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
          >
            <Card className="group relative overflow-hidden h-full glass border-primary/20 hover:border-primary/40 transition-all duration-500 hover:shadow-premium-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <CardHeader className="relative z-10">
                <div className="flex items-center space-x-4 mb-6">
                  <motion.div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300"
                    whileHover={{ rotate: -5, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </motion.div>
                  <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors duration-300">
                    {solution.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ul className="space-y-4">
                  {solution.points.map((point, index) => (
                    <motion.li
                      key={index}
                      className="flex items-start space-x-4"
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="mt-2 h-3 w-3 rounded-full bg-primary animate-pulse flex-shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
