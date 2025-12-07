import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Target, Users, Shield, Lightbulb } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Results-Driven",
    description:
      "Every project is measured by business impact, not just technical achievement. I focus on solutions that drive ROI and create measurable value.",
  },
  {
    icon: Users,
    title: "Client Partnership",
    description:
      "I work as an extension of your team, not just a vendor. Clear communication, regular updates, and collaborative problem-solving are core to my approach.",
  },
  {
    icon: Shield,
    title: "Security & Compliance",
    description:
      "Enterprise-grade security and compliance are built into every solution from day one. Your data and your customers' data are always protected.",
  },
  {
    icon: Lightbulb,
    title: "Innovation with Purpose",
    description:
      "I leverage cutting-edge technology, but only when it serves a clear business purpose. Innovation for innovation's sake doesn't drive results.",
  },
];

export function AboutValues() {
  return (
    <section className="py-20 sm:py-32">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            My Values
          </h2>
          <p className="text-lg text-muted-foreground">
            The principles that guide every project and client relationship
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {values.map((value, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 mb-4">
                  <value.icon className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-xl">{value.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {value.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
