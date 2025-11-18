import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service | WRIGHTECH SOLUTIONS",
  description: "Terms of Service for WRIGHTECH SOLUTIONS - Legal terms and conditions for using our services.",
}

export default function TermsPage() {
  return (
    <div className="container px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-4xl font-bold">Terms of Service</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-muted-foreground mb-6">Last updated: December 2024</p>

          <h2>Acceptance of Terms</h2>
          <p>
            By accessing and using WRIGHTECH SOLUTIONS services, you accept and agree to be bound by the terms and
            provision of this agreement.
          </p>

          <h2>Services</h2>
          <p>
            WRIGHTECH SOLUTIONS provides AI chatbot development, full-stack web development, and automation services. All
            services are provided on a project basis with specific terms outlined in individual project agreements.
          </p>

          <h2>Project Agreements</h2>
          <p>
            Each project will be governed by a separate project agreement that outlines scope, timeline, deliverables,
            and payment terms. These terms supplement but do not replace the project-specific agreements.
          </p>

          <h2>Intellectual Property</h2>
          <p>
            Upon full payment, clients receive ownership of custom code and implementations developed specifically for
            their project. WRIGHTECH SOLUTIONS retains rights to general methodologies, frameworks, and reusable
            components.
          </p>

          <h2>Payment Terms</h2>
          <p>
            Payment terms are specified in individual project agreements. Generally, projects require a deposit to begin
            work, with remaining payments tied to milestone deliveries.
          </p>

          <h2>Confidentiality</h2>
          <p>
            We maintain strict confidentiality regarding all client information and project details. Non-disclosure
            agreements are available upon request for sensitive projects.
          </p>

          <h2>Limitation of Liability</h2>
          <p>
            WRIGHTECH SOLUTIONS liability is limited to the amount paid for services. We are not liable for indirect,
            incidental, or consequential damages.
          </p>

          <h2>Termination</h2>
          <p>
            Either party may terminate a project agreement with written notice. Termination terms and any applicable
            fees are outlined in individual project agreements.
          </p>

          <h2>Governing Law</h2>
          <p>These terms are governed by the laws of the jurisdiction where WRIGHTECH SOLUTIONS operates.</p>

          <h2>Contact Information</h2>
          <p>
            For questions about these terms, contact us at <a href="mailto:legal@wrighttech.com">legal@wrighttech.com</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
