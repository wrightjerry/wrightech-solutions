import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What's included in the project price?",
    answer:
      "All packages include discovery and planning, system architecture, development, testing, deployment, documentation, team training, and post-launch support. There are no hidden fees or surprise costs.",
  },
  {
    question: "How do payment terms work?",
    answer:
      "Projects typically require a 50% deposit to begin work, with the remaining balance paid upon completion. For larger projects, we can arrange milestone-based payments to align with deliverables.",
  },
  {
    question: "What if my project scope changes?",
    answer:
      "We understand that requirements can evolve. Any scope changes are discussed and approved before implementation, with transparent pricing for additional work. We'll always keep you informed of any impact on timeline or budget.",
  },
  {
    question: "Do you offer ongoing maintenance and support?",
    answer:
      "Yes, we offer various maintenance packages including bug fixes, feature updates, performance monitoring, and scaling assistance. Enterprise clients can also access priority support with guaranteed response times.",
  },
  {
    question: "What happens if I'm not satisfied with the results?",
    answer:
      "Client satisfaction is our priority. We work closely with you throughout the project with regular check-ins and demos. If you're not satisfied, we'll work together to address any concerns and ensure the final deliverable meets your expectations.",
  },
  {
    question: "Can you work with our existing development team?",
    answer:
      "Absolutely. We can collaborate with your internal team, provide technical leadership, or handle specific components of a larger project. We're flexible and adapt to your preferred working style and processes.",
  },
  {
    question: "How do you handle data security and compliance?",
    answer:
      "We implement enterprise-grade security measures including encryption, secure API handling, and compliance with GDPR, HIPAA, and other regulations as needed. All team members sign confidentiality agreements.",
  },
  {
    question: "What's the typical project timeline?",
    answer:
      "Timelines vary based on complexity: Starter projects take 2-4 weeks, Growth projects 4-8 weeks, and Enterprise projects 8-16 weeks. We provide detailed timelines during the discovery phase and keep you updated throughout.",
  },
]

export function PricingFAQ() {
  return (
    <section className="py-20 sm:py-32 bg-muted/30">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Pricing Questions</h2>
          <p className="text-lg text-muted-foreground">Common questions about our pricing and project terms</p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                <AccordionTrigger className="text-left font-medium hover:no-underline">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
