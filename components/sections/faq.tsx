import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqsSaaS = [
  {
    question:
      "How long does it take to build a production-ready SaaS platform?",
    answer:
      "MVP SaaS platforms take 8-12 weeks including multi-tenancy, billing, authentication, and core features. Full enterprise platforms with advanced features take 12-20 weeks. We provide weekly demos throughout.",
  },
  {
    question: "What's included in your SaaS platform builds?",
    answer:
      "All platforms include: multi-tenant architecture, Stripe subscription billing, user authentication (magic links/SSO), admin dashboards, analytics, email notifications, and deployment to production. Optional: integrations, customer success automation, and marketplace apps.",
  },
  {
    question: "How do you handle scaling and performance?",
    answer:
      "We build on proven stacks (Next.js, PostgreSQL, Redis) with built-in caching, database indexing, and CDN delivery. Architecture supports 10,000+ concurrent users. We provide load testing and performance monitoring setup.",
  },
  {
    question: "Can you integrate with Stripe for subscription billing?",
    answer:
      "Yes, we specialize in Stripe Billing integration including: recurring subscriptions, usage-based pricing, prorated upgrades/downgrades, dunning management, payment recovery, and customer portal.",
  },
  {
    question: "What about customer success automation features?",
    answer:
      "We implement health scoring (product usage + engagement tracking), automated onboarding sequences, churn prediction models, NPS surveys, and integrations with Intercom/HubSpot for CS teams.",
  },
  {
    question: "Do you build native integrations and Zapier apps?",
    answer:
      "Absolutely. We build OAuth 2.0 native integrations (Salesforce, HubSpot, Slack), webhook systems, REST APIs, and official apps for Zapier, Make, and n8n marketplaces.",
  },
];

const faqsGeneral = [
  {
    question: "What's your pricing model?",
    answer:
      "Fixed-price projects starting at $15k for MVPs, $30k-$60k for full platforms. Enterprise retainers available. All packages include code ownership, documentation, and 30 days post-launch support.",
  },
  {
    question: "Do you provide ongoing maintenance and support?",
    answer:
      "Yes, we offer monthly retainers ($2k-$8k/month) covering: bug fixes, feature updates, performance monitoring, security patches, and scaling support. Priority response times included.",
  },
  {
    question: "How do you ensure security and compliance?",
    answer:
      "We follow SOC 2 Type II standards: encryption at rest/transit, audit logging, role-based access control, secure API design, and penetration testing. HIPAA and GDPR compliance available.",
  },
  {
    question: "What happens after the project is completed?",
    answer:
      "You get: full source code ownership, comprehensive documentation, deployment guides, Loom video walkthroughs, and 30 days of free bug fixes. Optional: training sessions for your team and ongoing support retainers.",
  },
];

export function FAQ() {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about building your SaaS platform
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-8">
          {/* SaaS-Specific FAQs */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-primary">
              SaaS Platform Questions
            </h3>
            <Accordion type="single" collapsible className="space-y-4">
              {faqsSaaS.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`saas-${index}`}
                  className="border rounded-lg px-6 bg-background"
                >
                  <AccordionTrigger className="text-left font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* General FAQs */}
          <div>
            <h3 className="text-xl font-semibold mb-4">General Questions</h3>
            <Accordion type="single" collapsible className="space-y-4">
              {faqsGeneral.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`general-${index}`}
                  className="border rounded-lg px-6 bg-background"
                >
                  <AccordionTrigger className="text-left font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
