import type React from "react";
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { StickyCallButton } from "@/components/sticky-call-button";
import { AnnouncementBar } from "@/components/announcement-bar";
import { Analytics } from "@vercel/analytics/react";
import { Suspense } from "react";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

const dmSansBold = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans-bold",
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "WRIGHTECH SOLUTIONS - SaaS Development & AI Automation Agency",
  description:
    "Full-service SaaS development agency specializing in multi-tenant platforms, customer success automation, and revenue-driving integrations for scaling SaaS businesses.",
  generator: "Next.js",
  applicationName: "WRIGHTECH SOLUTIONS",
  referrer: "origin-when-cross-origin",
  keywords: [
    "SaaS Development Agency",
    "Multi-Tenant Architecture",
    "SaaS Platform Development",
    "Customer Success Automation",
    "SaaS Integrations",
    "Subscription Management",
    "Churn Reduction",
    "SaaS Onboarding",
    "AI Automation for SaaS",
    "SaaS Analytics",
    "Stripe Integration",
    "OAuth Implementation",
    "SaaS Security",
    "Zapier Integration",
    "n8n Workflows",
    "LangChain",
    "SaaS API Development",
    "Webhook Systems",
    "Health Score Tracking",
    "SaaS Metrics Dashboard",
  ],
  authors: [{ name: "WRIGHTECH SOLUTIONS" }],
  creator: "WRIGHTECH SOLUTIONS",
  publisher: "WRIGHTECH SOLUTIONS",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://wrigtech.io"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://wrigtech.io",
    title: "WRIGHTECH SOLUTIONS - SaaS Development & AI Automation Agency",
    description:
      "We build scalable SaaS platforms with subscription management, customer success automation, and native integrations that reduce churn and accelerate growth.",
    siteName: "WRIGHTECH SOLUTIONS",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "WRIGHTECH SOLUTIONS - SaaS Development Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WRIGHTECH SOLUTIONS - SaaS Development & AI Automation Agency",
    description:
      "We build scalable SaaS platforms with subscription management, customer success automation, and native integrations that reduce churn and accelerate growth.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSansBold.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "WRIGHTECH SOLUTIONS",
              url: "https://wrigtech.io",
              logo: "https://wrigtech.io/logo.png",
              description:
                "Full-service SaaS development agency specializing in multi-tenant platforms, customer success automation, and revenue-driving integrations for scaling SaaS businesses.",
              founder: {
                "@type": "Person",
                name: "WRIGHTECH SOLUTIONS",
              },
              sameAs: [],
              contactPoint: {
                "@type": "ContactPoint",
                email: "support@wrightech.io",
                contactType: "customer service",
                availableLanguage: ["English"],
              },
              areaServed: "Worldwide",
              serviceType: [
                "SaaS Platform Development",
                "Multi-Tenant Architecture",
                "Customer Success Automation",
                "SaaS Integrations & APIs",
                "Subscription Management Systems",
                "AI-Powered SaaS Features",
                "Churn Reduction Solutions",
                "SaaS Onboarding Automation",
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AnnouncementBar />
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <StickyCallButton />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
