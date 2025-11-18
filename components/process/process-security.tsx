import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Lock, Eye, FileCheck, Users, AlertTriangle } from "lucide-react"

const securityMeasures = [
  {
    icon: Shield,
    title: "Data Protection",
    description: "End-to-end encryption, secure data handling, and privacy-first design principles",
  },
  {
    icon: Lock,
    title: "Access Control",
    description: "Role-based permissions, multi-factor authentication, and secure API key management",
  },
  {
    icon: Eye,
    title: "Monitoring & Auditing",
    description: "Comprehensive logging, real-time monitoring, and regular security assessments",
  },
  {
    icon: FileCheck,
    title: "Compliance",
    description: "GDPR, HIPAA, SOC 2 compliance frameworks and industry-specific requirements",
  },
  {
    icon: Users,
    title: "Team Security",
    description: "Security training, background checks, and strict confidentiality agreements",
  },
  {
    icon: AlertTriangle,
    title: "Incident Response",
    description: "Rapid response procedures, breach notification, and recovery protocols",
  },
]

export function ProcessSecurity() {
  return (
    <section className="py-20 sm:py-32 bg-muted/30">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Security & Compliance</h2>
          <p className="text-lg text-muted-foreground">
            Enterprise-grade security measures and compliance frameworks built into every project
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {securityMeasures.map((measure, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 mb-4">
                  <measure.icon className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-lg">{measure.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">{measure.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-accent/5 border-accent/20">
          <CardHeader>
            <CardTitle className="text-xl text-center">Security-First Development</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="font-semibold mb-2">Development Practices</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Secure coding standards and code reviews</li>
                  <li>• Dependency scanning and vulnerability assessment</li>
                  <li>• Regular security testing and penetration testing</li>
                  <li>• Secure deployment and infrastructure management</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Compliance Standards</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• GDPR compliance for EU data protection</li>
                  <li>• HIPAA compliance for healthcare applications</li>
                  <li>• SOC 2 Type II for enterprise security</li>
                  <li>• Industry-specific regulatory requirements</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
