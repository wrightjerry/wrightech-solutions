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
    "SaaS Integrations Development | Native Integrations | WRIGHTECH SOLUTIONS",
  description:
    "Build native integrations, marketplace apps, and unified APIs that make your SaaS indispensable. Zapier, Slack, Salesforce, HubSpot, and custom integrations.",
  keywords: [
    "SaaS integrations",
    "native integrations",
    "Zapier integration",
    "API development",
    "webhook infrastructure",
    "marketplace apps",
    "integration platform",
    "third-party integrations",
  ],
};

const heroData = {
  badge: "Core Service",
  title: "SaaS Integrations & Ecosystem",
  subtitle:
    "Build the Integrations Your Customers Demand—Faster Than Competitors",
  description:
    "Native integrations, marketplace presence, and unified APIs that increase retention by 45%, enable expansion revenue, and make your SaaS sticky in customer workflows.",
  stats: [
    {
      label: "Retention Increase",
      value: "+45%",
      subtext: "With 5+ integrations",
    },
    {
      label: "Expansion Revenue",
      value: "+$180K ARR",
      subtext: "Per integration",
    },
    { label: "Faster Development", value: "4x", subtext: "vs in-house teams" },
  ],
};

const capabilitiesData = {
  title: "Integration Development Capabilities",
  description: "From simple webhooks to complex marketplace apps",
  capabilities: [
    {
      category: "Native Integrations",
      icon: "Plug",
      items: [
        "OAuth 2.0 Authentication",
        "Bi-Directional Sync",
        "Webhook Infrastructure",
        "Rate Limiting & Throttling",
        "Error Handling & Retry Logic",
      ],
    },
    {
      category: "Marketplace Apps",
      icon: "Store",
      items: [
        "Zapier Native Integration",
        "Make (Integromat) Apps",
        "n8n Cloud Nodes",
        "Salesforce AppExchange",
        "HubSpot App Marketplace",
        "Slack App Directory",
      ],
    },
    {
      category: "Popular Integrations",
      icon: "Link",
      items: [
        "CRM & Sales (Salesforce, HubSpot)",
        "Communication (Slack, Teams)",
        "Project Management (Jira, Asana)",
        "Marketing Automation (Mailchimp)",
        "E-commerce (Shopify, Stripe)",
        "Productivity (Google Workspace)",
      ],
    },
    {
      category: "API Development",
      icon: "Code",
      items: [
        "RESTful API Design",
        "GraphQL APIs",
        "Webhook Systems",
        "API Documentation (OpenAPI/Swagger)",
        "SDK Development (JS, Python, PHP)",
      ],
    },
    {
      category: "Data Transformation",
      icon: "Shuffle",
      items: [
        "Custom Field Mapping",
        "Data Normalization",
        "Custom Business Logic",
        "Bulk Import/Export Operations",
        "Conflict Resolution Strategies",
      ],
    },
    {
      category: "Integration Management",
      icon: "Settings",
      items: [
        "User-Facing Integration Settings UI",
        "Real-time Sync Status Dashboard",
        "Integration Usage Analytics",
        "White-Label Options",
        "Multi-Account Support",
      ],
    },
  ],
};

const processData = {
  title: "Integration Development Process",
  steps: [
    {
      title: "Discovery & Planning",
      description: "Analysis, API review, security audit, and roadmap.",
    },
    {
      title: "Core Development",
      description: "Auth, API client, sync engine, and testing suite.",
    },
    {
      title: "User Interface",
      description: "Settings pages, connection flows, and status dashboards.",
    },
    {
      title: "Testing & Optimization",
      description:
        "End-to-end testing, performance tuning, and security audit.",
    },
    {
      title: "Launch & Marketplace",
      description: "Deployment, marketplace listing, and user documentation.",
    },
  ],
};

const techStackData = {
  title: "Integration Technology Stack",
  categories: [
    {
      name: "Automation Platforms",
      technologies: [
        "Zapier Platform",
        "Make (Integromat)",
        "n8n",
        "Pipedream",
        "IFTTT",
      ],
    },
    {
      name: "Authentication",
      technologies: ["OAuth 2.0", "OAuth 1.0a", "API Keys", "JWT", "SAML"],
    },
    {
      name: "Queue Systems",
      technologies: ["BullMQ", "Redis Queue", "AWS SQS", "RabbitMQ", "Kafka"],
    },
    {
      name: "API Tools",
      technologies: [
        "Postman",
        "Insomnia",
        "OpenAPI",
        "Swagger",
        "GraphQL Playground",
      ],
    },
    {
      name: "SDKs & Libraries",
      technologies: ["Node.js", "Python", "PHP", "Ruby", "axios", "node-fetch"],
    },
    {
      name: "Monitoring",
      technologies: ["Sentry", "Datadog", "New Relic", "Prometheus", "Grafana"],
    },
  ],
};

const deliverablesData = {
  title: "What You Get",
  deliverables: [
    {
      title: "Working Integration",
      description: "A fully functional integration with robust features.",
      metrics: [
        "OAuth 2.0 Auth",
        "Bi-directional Sync",
        "Webhook Support",
        "Error Handling",
      ],
    },
    {
      title: "User Interface",
      description: "A user-friendly interface for managing the integration.",
      metrics: [
        "Settings Page",
        "Connection Flow",
        "Status Dashboard",
        "Mobile Responsive",
      ],
    },
    {
      title: "Documentation",
      description: "Comprehensive documentation for users and developers.",
      metrics: [
        "User Guides",
        "Video Tutorials",
        "API Docs",
        "Troubleshooting FAQ",
      ],
    },
    {
      title: "Marketplace Presence",
      description: "Listing on relevant app marketplaces if applicable.",
      metrics: [
        "Zapier Listing",
        "Salesforce AppExchange",
        "HubSpot Marketplace",
        "Marketing Assets",
      ],
    },
  ],
};

const caseStudiesData = {
  title: "Integration Success Stories",
  studies: [
    {
      title: "Project Management SaaS - 15 Native Integrations",
      industry: "B2B SaaS",
      description:
        "Built integrations with Slack, Jira, GitHub, Asana, Google Drive, and 10+ more tools",
      results: [
        { metric: "Retention Increase", value: "+45%" },
        { metric: "Expansion Revenue", value: "+$180K ARR" },
        { metric: "Integrations Built", value: "15" },
      ],
      technologies: ["OAuth 2.0", "Webhooks", "n8n", "Redis Queue"],
      slug: "project-management-integrations",
    },
    {
      title: "E-commerce Analytics - Shopify App",
      industry: "E-commerce SaaS",
      description:
        "Developed Shopify app with real-time inventory sync and 10K+ active installations",
      results: [
        { metric: "Active Installs", value: "10,000+" },
        { metric: "App Store Rating", value: "4.8/5.0" },
        { metric: "Sync Reliability", value: "99.9%" },
      ],
      technologies: ["Shopify API", "GraphQL", "Webhooks", "PostgreSQL"],
      slug: "shopify-analytics-app",
    },
  ],
};

const faqData = {
  title: "Frequently Asked Questions",
  faqs: [
    {
      question: "How long does it take to build an integration?",
      answer:
        "Simple integrations (OAuth + basic sync) take 3-4 weeks. Complex integrations with custom field mapping, bulk operations, and marketplace submission take 6-8 weeks. We can build multiple integrations in parallel to speed up your roadmap.",
    },
    {
      question: "Which integrations should we prioritize?",
      answer:
        "We analyze your customer requests, competitor integrations, and market demand to prioritize. Typically: CRM (Salesforce, HubSpot), communication (Slack, Teams), project management (Jira, Asana), and automation platforms (Zapier) are highest priority. We create a data-driven roadmap based on potential retention and expansion impact.",
    },
    {
      question: "Do you handle OAuth authentication and security?",
      answer:
        "Yes. We implement OAuth 2.0 (or 1.0a if needed) with secure token storage, automatic refresh, scope management, and encryption. We follow OWASP security best practices, including webhook signature verification, rate limiting, and audit logging. All integrations undergo security review before launch.",
    },
    {
      question: "Can you build integrations for platforms not listed?",
      answer:
        "Absolutely. If the platform has a public API, we can build an integration. We've worked with niche industry tools, legacy systems, and custom APIs. We'll review the third-party API documentation and provide a feasibility assessment and timeline.",
    },
    {
      question: "What happens if the third-party API changes?",
      answer:
        "We monitor third-party API changelog feeds and implement version management. When breaking changes occur, we update the integration and notify users with migration guides. Many clients opt for ongoing maintenance retainers to ensure integrations stay current with API updates.",
    },
    {
      question: "Do you provide ongoing integration maintenance?",
      answer:
        "Yes. We offer flexible retainer packages for: monitoring integration health, API version updates, adding new endpoints/features, performance optimization, bug fixes, and support for user issues. Many clients bundle integration development with ongoing maintenance.",
    },
  ],
};

const ctaData = {
  title: "Ready to Build the Integrations Your Customers Want?",
  description:
    "Let's analyze your integration opportunities and create a roadmap to increase retention and expansion revenue.",
  primaryCTA: {
    text: "Get Integration Roadmap",
    href: "/contact",
  },
  secondaryCTA: {
    text: "View Pricing",
    href: "/pricing",
  },
};

export default function IntegrationsPage() {
  return (
    <main>
      <ServiceHero {...heroData} />
      <ServiceCapabilities {...capabilitiesData} />
      <ServiceProcess {...processData} />
      <ServiceTech {...techStackData} />
      <ServiceDeliverables {...deliverablesData} />
      <ServiceCaseStudies serviceType="automation" />
      <ServiceFAQ {...faqData} />
      <ServiceCTA {...ctaData} />
    </main>
  );
}
