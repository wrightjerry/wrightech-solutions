import { ServiceHero } from "@/components/service-hero";
import { ServiceCapabilities } from "@/components/service-capabilities";
import { ServiceProcess } from "@/components/service-process";
import { ServiceTech } from "@/components/service-tech";
import { ServiceDeliverables } from "@/components/service-deliverables";
import { ServiceCaseStudies } from "@/components/service-case-studies";
import { ServiceFAQ } from "@/components/service-faq";
import { ServiceCTA } from "@/components/service-cta";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "SaaS Platform Development | Multi-Tenant Architecture | WRIGHTECH SOLUTIONS",
  description:
    "Build scalable, multi-tenant SaaS platforms with subscription management, advanced analytics, and enterprise features. From MVP to Series B scale.",
  keywords: [
    "SaaS development",
    "multi-tenant architecture",
    "subscription management",
    "SaaS platform",
    "SaaS MVP development",
    "enterprise SaaS",
    "B2B SaaS",
    "SaaS infrastructure",
  ],
  openGraph: {
    title: "SaaS Platform Development Services",
    description:
      "End-to-end SaaS platform development with proven multi-tenant architecture and subscription systems",
  },
};

const heroData = {
  badge: "Core Service",
  title: "SaaS Platform Development",
  subtitle: "Build Scalable, Multi-Tenant SaaS Applications That Drive Revenue",
  description:
    "We develop complete SaaS platforms from MVP to enterprise scale—subscription management, multi-tenancy, user onboarding, analytics, and AI features that increase retention and accelerate growth.",
  stats: [
    { label: "Average MRR Growth", value: "240%", subtext: "First 6 months" },
    { label: "Platform Uptime", value: "99.9%", subtext: "Enterprise SLA" },
    {
      label: "Faster Time-to-Market",
      value: "3x",
      subtext: "vs in-house teams",
    },
  ],
};

const capabilitiesData = {
  title: "Complete SaaS Platform Capabilities",
  capabilities: [
    {
      category: "Core SaaS Infrastructure",
      items: [
        "Multi-Tenant Architecture",
        "Subscription & Billing",
        "Role-Based Access Control",
        "RESTful & GraphQL APIs",
        "White-Label Capabilities",
      ],
    },
    {
      category: "User Experience & Growth",
      items: [
        "Interactive Onboarding",
        "Analytics Dashboards",
        "In-App Notifications",
        "Self-Service Portal",
        "Mobile-Responsive Design",
      ],
    },
    {
      category: "Monetization & Retention",
      items: [
        "Usage-Based Pricing",
        "Feature Flagging",
        "Customer Health Scoring",
        "Automated Dunning",
        "Referral Programs",
      ],
    },
    {
      category: "AI & Automation",
      items: [
        "AI-Powered Recommendations",
        "Predictive Analytics",
        "Automated Segmentation",
        "Natural Language Search",
        "Smart Notifications",
      ],
    },
  ],
};

const processData = {
  title: "Our SaaS Development Process",
  steps: [
    {
      title: "Discovery & Architecture",
      description:
        "Phase 1 (1-2 weeks): SaaS business model analysis, multi-tenant architecture design, database schema design with tenant isolation, API structure & integration planning, security & compliance requirements, and technology stack recommendations.",
    },
    {
      title: "MVP Development",
      description:
        "Phase 2 (6-8 weeks): User authentication & authorization, multi-tenant database implementation, core feature development (3-5 features), subscription & payment integration, admin dashboard & basic analytics, and email notification system.",
    },
    {
      title: "Onboarding & Retention",
      description:
        "Phase 3 (2-3 weeks): Interactive onboarding flow, user activation tracking, in-app guidance & tooltips, customer health scoring setup, usage analytics dashboard, and automated email sequences.",
    },
    {
      title: "Integrations & Automation",
      description:
        "Phase 4 (3-4 weeks): Third-party API integrations, webhook infrastructure, automated workflows, feature flagging system, A/B testing framework, and advanced reporting.",
    },
    {
      title: "Launch & Optimization",
      description:
        "Phase 5 (2 weeks): Performance optimization, security hardening & penetration testing, load testing & scaling preparation, documentation & API guides, team training sessions, and 30-day post-launch support.",
    },
  ],
};

const techStackData = {
  title: "Enterprise-Grade Technology Stack",
  categories: [
    {
      name: "Frontend",
      technologies: [
        "Next.js 14",
        "React 18",
        "TypeScript",
        "Tailwind CSS",
        "Shadcn UI",
        "Framer Motion",
      ],
    },
    {
      name: "Backend",
      technologies: [
        "Node.js",
        "PostgreSQL",
        "Prisma ORM",
        "Redis",
        "GraphQL",
        "tRPC",
      ],
    },
    {
      name: "SaaS Infrastructure",
      technologies: [
        "Row-Level Security",
        "Multi-tenant DB",
        "Queue Systems",
        "Event Streaming",
        "Caching Layers",
      ],
    },
    {
      name: "Payments & Billing",
      technologies: [
        "Stripe Billing",
        "Stripe Connect",
        "Paddle",
        "Usage Metering",
        "Invoice Generation",
      ],
    },
    {
      name: "Authentication",
      technologies: ["NextAuth.js", "OAuth 2.0", "JWT", "SAML SSO", "2FA/MFA"],
    },
    {
      name: "Analytics & Monitoring",
      technologies: [
        "PostHog",
        "Mixpanel",
        "Sentry",
        "Datadog",
        "Custom Dashboards",
      ],
    },
    {
      name: "AI & ML",
      technologies: [
        "OpenAI GPT-4",
        "LangChain",
        "Pinecone",
        "Embeddings",
        "Vector Search",
      ],
    },
    {
      name: "DevOps",
      technologies: ["Vercel", "AWS", "Docker", "GitHub Actions", "Monitoring"],
    },
  ],
};

const deliverablesData = {
  title: "What You Get",
  deliverables: [
    {
      title: "Complete SaaS Platform",
      description:
        "Multi-tenant architecture with full data isolation, subscription management & billing system, user authentication with RBAC, admin dashboard & analytics, API with comprehensive documentation, and mobile-responsive design.",
      metrics: ["99.9% Uptime SLA", "Sub-200ms Response Times", "SOC 2 Ready"],
    },
    {
      title: "Growth Infrastructure",
      description:
        "Interactive onboarding flow with activation tracking, customer health scoring system, in-app messaging & notifications, feature flagging & A/B testing, usage analytics & reporting, and automated email workflows.",
      metrics: [
        "3x Faster Onboarding",
        "45% Higher Activation",
        "Real-time Analytics",
      ],
    },
    {
      title: "Technical Documentation",
      description:
        "System architecture diagrams, API documentation (Swagger/OpenAPI), database schema & ERD, security & compliance docs, deployment & scaling guides, and team training materials.",
      metrics: ["100+ Pages", "Interactive API Docs", "Video Walkthroughs"],
    },
    {
      title: "Ongoing Support",
      description:
        "30-day post-launch support included, bug fixes & performance optimization, security updates & patches, feature enhancement roadmap, monthly retainer options available, and priority support SLA.",
      metrics: [
        "<4hr Response Time",
        "Dedicated Slack Channel",
        "Monthly Check-ins",
      ],
    },
  ],
};

const caseStudiesData = {
  title: "SaaS Platforms We've Built",
  studies: [
    {
      title: "E-commerce Analytics SaaS",
      industry: "E-commerce SaaS",
      description:
        "Multi-tenant analytics platform for Shopify merchants with predictive churn alerts",
      results: [
        { metric: "MRR Growth", value: "+240%" },
        { metric: "Churn Reduction", value: "-62%" },
        { metric: "Faster Onboarding", value: "3x" },
      ],
      technologies: ["Next.js", "PostgreSQL", "Stripe", "Shopify API"],
      slug: "ecommerce-analytics-saas",
    },
    {
      title: "Project Management SaaS",
      industry: "B2B SaaS",
      description:
        "Team collaboration platform with 15+ native integrations and real-time updates",
      results: [
        { metric: "Integrations", value: "15+" },
        { metric: "Retention", value: "+45%" },
        { metric: "Expansion Revenue", value: "+$180K ARR" },
      ],
      technologies: ["React", "Node.js", "WebSockets", "Redis"],
      slug: "project-management-saas",
    },
  ],
};

const faqData = {
  title: "Frequently Asked Questions",
  faqs: [
    {
      question:
        "How do you handle multi-tenant architecture and data isolation?",
      answer:
        "We implement proven multi-tenancy patterns based on your scale and compliance needs. Options include schema-per-tenant (complete isolation), row-level security (shared schema), or hybrid approaches. All implementations include tenant context enforcement, data encryption at rest and in transit, audit logging, and backup/restore procedures.",
    },
    {
      question: "What subscription and billing features do you support?",
      answer:
        "We integrate with Stripe Billing or Paddle for: recurring subscriptions (monthly/yearly), free trials with automatic conversion, usage-based/metered billing, plan upgrades/downgrades with proration, dunning & payment recovery, invoice generation, and tax calculation. We also support multi-currency and custom billing cycles.",
    },
    {
      question: "How long does it take to build a SaaS MVP?",
      answer:
        "A typical SaaS MVP with core features takes 8-12 weeks from kickoff to launch. This includes: authentication, multi-tenancy, 3-5 core features, subscription billing, basic analytics, and onboarding flow. Timeline varies based on complexity, integrations needed, and custom requirements.",
    },
    {
      question: "Can you scale the platform as we grow?",
      answer:
        "Absolutely. We build with scalability from day one: horizontal scaling architecture, database query optimization, caching strategies (Redis), queue systems for async tasks, CDN integration, monitoring & alerting, and performance testing. We've scaled platforms to 100K+ users and millions of API requests per day.",
    },
    {
      question: "What security measures do you implement?",
      answer:
        "We follow security best practices: data encryption (AES-256 at rest, TLS 1.3 in transit), SQL injection prevention, XSS/CSRF protection, rate limiting & DDoS mitigation, regular security audits, SOC 2 / GDPR / HIPAA compliance preparation, audit logging, 2FA/MFA support, and secure API key management.",
    },
    {
      question: "Do you provide ongoing maintenance and support?",
      answer:
        "Yes. All projects include 30 days of post-launch support. After that, we offer flexible retainer packages: bug fixes & security patches, feature enhancements, performance optimization, scaling support, monthly analytics reviews, and priority support SLA. Many clients stay with us for ongoing development.",
    },
  ],
};

const ctaData = {
  title: "Ready to Build Your SaaS Platform?",
  description:
    "Let's discuss your vision and create a roadmap to launch your scalable SaaS business.",
  primaryCTA: {
    text: "Schedule Strategy Session",
    href: "/contact",
  },
  secondaryCTA: {
    text: "View Pricing",
    href: "/pricing",
  },
};

export default function SaaSPlatformPage() {
  return (
    <main>
      <ServiceHero {...heroData} />
      <ServiceCapabilities {...capabilitiesData} />
      <ServiceProcess {...processData} />
      <ServiceTech {...techStackData} />
      <ServiceDeliverables {...deliverablesData} />
      <ServiceCaseStudies {...caseStudiesData} />
      <ServiceFAQ {...faqData} />
      <ServiceCTA {...ctaData} />
    </main>
  );
}
