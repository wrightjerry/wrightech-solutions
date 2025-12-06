import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy | WRIGHTECH SOLUTIONS",
  description: "Privacy Policy for WRIGHTECH SOLUTIONS - How we collect, use, and protect your personal information.",
}

export default function PrivacyPage() {
  return (
    <div className="container px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-4xl font-bold">Privacy Policy</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-muted-foreground mb-6">Last updated: December 2024</p>

          <h2>Information We Collect</h2>
          <p>
            We collect information you provide directly to us, such as when you contact us, request a consultation, or
            subscribe to our newsletter. This may include your name, email address, company information, and project
            details.
          </p>

          <h2>How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your inquiries and provide requested services</li>
            <li>Send you updates about our services and industry insights</li>
            <li>Improve our website and services</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2>Information Sharing</h2>
          <p>
            We do not sell, trade, or otherwise transfer your personal information to third parties without your
            consent, except as described in this policy or as required by law.
          </p>

          <h2>Data Security</h2>
          <p>
            We implement appropriate security measures to protect your personal information against unauthorized access,
            alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
          </p>

          <h2>Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access and update your personal information</li>
            <li>Request deletion of your personal information</li>
            <li>Opt out of marketing communications</li>
            <li>Request a copy of your data</li>
          </ul>

          <h2>Cookies</h2>
          <p>
            We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and
            understand where our visitors are coming from.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at{" "}
            <a href="mailto:privacy@wrightech.io">privacy@wrightech.io</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
