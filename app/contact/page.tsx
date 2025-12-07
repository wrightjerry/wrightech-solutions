import type { Metadata } from "next";
import ContactHero from "@/components/contact/contact-hero";
import ContactForm from "@/components/contact/contact-form";
import ContactInfo from "@/components/contact/contact-info";

export const metadata: Metadata = {
  title: "Contact - Get Your AI Project Started | WRIGHTECH SOLUTIONS",
  description:
    "Ready to build AI chatbots, full-stack apps, or automation systems? Contact me for a discovery call and custom proposal.",
  openGraph: {
    title: "Contact - Get Your AI Project Started | WRIGHTECH SOLUTIONS",
    description:
      "Ready to build AI chatbots, full-stack apps, or automation systems? Contact me for a discovery call.",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <ContactHero />
      <div className="py-12 bg-gradient-to-b from-background via-muted/20 to-background">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-3">
            {/* Main Form - Takes 2 columns */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

            {/* Sidebar Info - Takes 1 column */}
            <div>
              <ContactInfo />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
