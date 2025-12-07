import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Layers,
  Code,
  Shield,
  Rocket,
  CheckCircle,
} from "lucide-react";

const processSteps = [
  {
    icon: Search,
    title: "Discovery & Planning",
    duration: "1-2 weeks",
    description:
      "Deep dive into your business needs, technical requirements, and success metrics",
    deliverables: [
      "Requirements documentation",
      "Technical architecture plan",
      "Project timeline and milestones",
      "Risk assessment and mitigation plan",
    ],
    activities: [
      "Stakeholder interviews and workshops",
      "Current system analysis and audit",
      "User journey mapping and persona development",
      "Technical feasibility assessment",
      "Success metrics and KPI definition",
    ],
  },
  {
    icon: Layers,
    title: "Architecture & Design",
    duration: "1-2 weeks",
    description:
      "Design scalable system architecture with security and performance in mind",
    deliverables: [
      "System architecture diagrams",
      "Database schema design",
      "API specification and documentation",
      "Security and compliance framework",
    ],
    activities: [
      "Technology stack selection and validation",
      "Scalability planning and load testing strategy",
      "Integration mapping with existing systems",
      "UI/UX wireframes and prototypes",
      "Security architecture and threat modeling",
    ],
  },
  {
    icon: Code,
    title: "Development & Implementation",
    duration: "4-12 weeks",
    description:
      "Agile development with regular progress updates and feedback loops",
    deliverables: [
      "Working software increments",
      "Code documentation and comments",
      "Unit and integration tests",
      "Progress reports and demos",
    ],
    activities: [
      "Sprint planning and daily standups",
      "Feature development and code reviews",
      "Continuous integration and testing",
      "Regular client demos and feedback sessions",
      "Performance optimization and monitoring",
    ],
  },
  {
    icon: Shield,
    title: "QA, Security & Compliance",
    duration: "1-2 weeks",
    description:
      "Comprehensive testing, security audits, and compliance verification",
    deliverables: [
      "Test results and coverage reports",
      "Security audit documentation",
      "Compliance certification",
      "Performance benchmarks",
    ],
    activities: [
      "Automated and manual testing procedures",
      "Security penetration testing",
      "GDPR/HIPAA compliance verification",
      "Load testing and performance validation",
      "Accessibility testing and optimization",
    ],
  },
  {
    icon: Rocket,
    title: "Launch & Handoff",
    duration: "1 week",
    description:
      "Smooth deployment with documentation, training, and ongoing support setup",
    deliverables: [
      "Production deployment",
      "User training materials",
      "Maintenance documentation",
      "Support and monitoring setup",
    ],
    activities: [
      "Production environment setup",
      "Data migration and system cutover",
      "Team training and knowledge transfer",
      "Monitoring and alerting configuration",
      "Post-launch support planning",
    ],
  },
];

export function ProcessTimeline() {
  return (
    <section className="py-20 sm:py-32">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Development Timeline
          </h2>
          <p className="text-lg text-muted-foreground">
            Each phase builds upon the previous one, ensuring quality and
            alignment with your business goals
          </p>
        </div>

        <div className="space-y-12">
          {processSteps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="overflow-hidden">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row items-start justify-between mb-4 gap-4">
                    <div className="flex items-start sm:items-center space-x-3 sm:space-x-4 flex-1">
                      <div className="flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-accent/10 flex-shrink-0">
                        <step.icon className="h-6 w-6 sm:h-8 sm:w-8 text-accent" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                          <CardTitle className="text-xl sm:text-2xl">
                            {step.title}
                          </CardTitle>
                          <Badge
                            variant="secondary"
                            className="self-start sm:self-auto"
                          >
                            {step.duration}
                          </Badge>
                        </div>
                        <CardDescription className="text-sm sm:text-base">
                          {step.description}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-accent/20 self-end sm:self-start">
                      {index + 1}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 md:grid-cols-2">
                    {/* Deliverables */}
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center">
                        <CheckCircle className="mr-2 h-4 w-4 text-accent" />
                        Key Deliverables
                      </h4>
                      <ul className="space-y-2">
                        {step.deliverables.map(
                          (deliverable, deliverableIndex) => (
                            <li
                              key={deliverableIndex}
                              className="flex items-start text-sm"
                            >
                              <div className="mr-2 mt-1.5 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />
                              {deliverable}
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    {/* Activities */}
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center">
                        <Code className="mr-2 h-4 w-4 text-accent" />
                        Key Activities
                      </h4>
                      <ul className="space-y-2">
                        {step.activities.map((activity, activityIndex) => (
                          <li
                            key={activityIndex}
                            className="flex items-start text-sm"
                          >
                            <div className="mr-2 mt-1.5 h-1.5 w-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Connector Arrow */}
              {index < processSteps.length - 1 && (
                <div className="flex justify-center my-6">
                  <div className="flex flex-col items-center">
                    <div className="w-0.5 h-8 bg-accent/30"></div>
                    <div className="w-0 h-0 border-l-4 border-r-4 border-t-8 border-l-transparent border-r-transparent border-t-accent/30"></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
