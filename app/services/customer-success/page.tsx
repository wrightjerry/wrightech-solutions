import { ServiceHero } from "@/components/service-hero";
import { ServiceCapabilities } from "@/components/service-capabilities";
import { ProblemSolution } from "@/components/problem-solution";
import { ServiceProcess } from "@/components/service-process";
import { ServiceTech } from "@/components/service-tech";
import { ServiceDeliverables } from "@/components/service-deliverables";
import { ServiceCaseStudies } from "@/components/service-case-studies";
import { ServiceFAQ } from "@/components/service-faq";
import { ServiceCTA } from "@/components/service-cta";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Customer Success Automation | Reduce SaaS Churn | WRIGHTECH SOLUTIONS",
  description:
    "Automate customer success workflows, reduce churn by 60%+, and scale your CS team without headcount. Health scoring, onboarding automation, and AI support.",
  keywords: [
    "customer success automation",
    "reduce SaaS churn",
    "customer health scoring",
    "automated onboarding",
    "CS automation",
    "churn prediction",
    "customer retention",
    "AI customer support",
  ],
};

const heroData = {
  badge: "Core Service",
  title: "Customer Success Automation",
  subtitle: "Reduce Churn, Scale CS Operations, Maximize Lifetime Value",
  description:
    "Automated onboarding, health scoring, intervention workflows, and AI-powered support that keeps customers successful—without scaling your CS headcount.",
  stats: [
    {
      label: "Average Churn Reduction",
      value: "62%",
      subtext: "Within 6 months",
    },
    {
      label: "CS Team Efficiency",
      value: "3x",
      subtext: "More accounts per CSM",
    },
    {
      label: "Support Ticket Reduction",
      value: "70%",
      subtext: "With AI automation",
    },
  ],
};

const problemSolutionData = {
  problem: {
    title: "SaaS Customer Success Challenges",
    description:
      "Growing SaaS companies struggle to keep customers successful and engaged",
    points: [
      "High churn rates eating 5-10% of MRR monthly",
      "Manual onboarding doesn't scale beyond 50-100 customers",
      "Can't identify at-risk customers until it's too late",
      "CS team overwhelmed with reactive support tickets",
      "No visibility into product usage and engagement",
      "Expansion opportunities missed due to lack of insights",
    ],
  },
  solution: {
    title: "Intelligent CS Automation System",
    description: "Data-driven automation that scales your CS operations",
    points: [
      "Automated onboarding with milestone tracking & nudges",
      "Real-time health scoring with predictive churn alerts",
      "Proactive intervention workflows for at-risk accounts",
      "AI chatbots handling 70% of tier-1 support 24/7",
      "Usage analytics dashboard for CS team visibility",
      "Automated expansion opportunity detection & outreach",
    ],
  },
};

const capabilitiesData = {
  title: "Customer Success Automation Capabilities",
  capabilities: [
    {
      category: "Onboarding Automation",
      items: [
        "Multi-Step Onboarding Flows",
        "Activation Tracking",
        "Smart Nudges & Reminders",
        "Personalized Onboarding Paths",
        "Onboarding Analytics",
      ],
    },
    {
      category: "Health Scoring & Monitoring",
      items: [
        "Real-Time Health Scores",
        "Churn Prediction Models",
        "Usage Analytics",
        "Engagement Scoring",
        "Automated Alerts",
      ],
    },
    {
      category: "Intervention Workflows",
      items: [
        "Automated Playbooks",
        "Email Sequences",
        "In-App Messaging",
        "Task Automation",
        "Escalation Rules",
      ],
    },
    {
      category: "AI-Powered Support",
      items: [
        "AI Chatbot (24/7)",
        "Knowledge Base Integration",
        "Ticket Routing",
        "Sentiment Analysis",
        "Multi-Language Support",
      ],
    },
    {
      category: "Expansion & Upsell",
      items: [
        "Usage-Based Triggers",
        "Feature Adoption Tracking",
        "Automated Upgrade Prompts",
        "Expansion Opportunity Scoring",
        "Referral Program Automation",
      ],
    },
    {
      category: "CS Team Dashboards",
      items: [
        "Account Health Overview",
        "Churn Risk Pipeline",
        "Onboarding Funnel",
        "CS Performance Metrics",
        "Custom Reports",
      ],
    },
  ],
};

const processData = {
  title: "CS Automation Implementation Process",
  steps: [
    {
      title: "Discovery & Audit",
      description:
        "Current CS process audit, churn analysis & root cause identification, data source mapping, health score model design, automation workflow planning, and success metrics definition.",
    },
    {
      title: "Onboarding Automation",
      description:
        "Multi-step onboarding flow implementation, activation milestone tracking, automated email sequences, in-app tooltips & guidance, progress dashboard for users, and drop-off analysis setup.",
    },
    {
      title: "Health Scoring & Alerts",
      description:
        "Health score algorithm implementation, real-time score calculation engine, churn prediction model training, alert system setup, CS dashboard with health overview, and historical trend analysis.",
    },
    {
      title: "AI Support & Workflows",
      description:
        "AI chatbot training on your data, knowledge base integration, automated intervention workflows, ticket routing & escalation rules, expansion opportunity detection, and team training & handoff.",
    },
  ],
};

const techStackData = {
  title: "Customer Success Tech Stack",
  categories: [
    {
      name: "CS Platforms",
      technologies: [
        "ChurnZero",
        "Gainsight",
        "Totango",
        "Vitally",
        "Custom Solutions",
      ],
    },
    {
      name: "Product Analytics",
      technologies: ["Mixpanel", "Amplitude", "PostHog", "Heap", "Segment"],
    },
    {
      name: "AI & Chatbots",
      technologies: [
        "OpenAI GPT-4",
        "LangChain",
        "Pinecone",
        "Intercom AI",
        "Zendesk AI",
      ],
    },
    {
      name: "Communication",
      technologies: [
        "Customer.io",
        "Intercom",
        "Slack API",
        "SendGrid",
        "Twilio",
      ],
    },
    {
      name: "Data & Analytics",
      technologies: ["PostgreSQL", "BigQuery", "dbt", "Python", "Jupyter"],
    },
    {
      name: "Integrations",
      technologies: ["Zapier", "n8n", "Make", "Webhooks", "Custom APIs"],
    },
  ],
};

const deliverablesData = {
  title: "What You Get",
  deliverables: [
    {
      title: "Automated Onboarding System",
      description:
        "Multi-step onboarding flow with progress tracking, activation milestone definitions & tracking, automated nudges & reminder emails, in-app tooltips & walkthroughs, onboarding analytics dashboard, and drop-off analysis & optimization reports.",
      metrics: [
        "210% increase in activation rate",
        "75% reduction in time-to-value",
        "85% onboarding completion rate",
      ],
    },
    {
      title: "Health Scoring Engine",
      description:
        "Real-time customer health scores (0-100), churn prediction model with 30-60 day forecast, automated risk alerts via Slack & email, CS team dashboard with account overview, historical health trends & cohort analysis, and custom scoring model based on your data.",
      metrics: [
        "62% reduction in churn rate",
        "90% accuracy in churn prediction",
        "3x CS team efficiency",
      ],
    },
    {
      title: "AI Support Chatbot",
      description:
        "24/7 AI chatbot handling tier-1 support, knowledge base integration & semantic search, multi-language support (50+ languages), sentiment analysis & auto-escalation, conversation analytics & improvement insights, and human handoff for complex issues.",
      metrics: [
        "70% support ticket reduction",
        "85% tier-1 resolution rate",
        "24/7 instant response time",
      ],
    },
    {
      title: "Intervention Workflows",
      description:
        "Automated playbooks for at-risk accounts, email drip campaigns for re-engagement, in-app messaging based on behavior, task automation for CS team, expansion opportunity alerts, and referral program automation.",
      metrics: [
        "45% increase in expansion revenue",
        "80% at-risk account recovery",
        "60% faster intervention time",
      ],
    },
  ],
};

const caseStudiesData = {
  title: "CS Automation Success Stories",
  studies: [
    {
      title: "EdTech Platform - Churn Reduction",
      industry: "EdTech SaaS",
      description:
        "Reduced churn from 8% to 3% MRR with automated health scoring and intervention workflows",
      results: [
        { metric: "Churn Reduction", value: "-62%" },
        { metric: "Support Tickets", value: "-70%" },
        { metric: "NPS Score", value: "+28 points" },
      ],
      technologies: ["Mixpanel", "Customer.io", "OpenAI", "Slack API"],
      slug: "edtech-churn-reduction",
    },
    {
      title: "B2B SaaS - Onboarding Optimization",
      industry: "B2B SaaS",
      description:
        "Increased activation rate by 3x with automated onboarding and AI-powered guidance",
      results: [
        { metric: "Activation Rate", value: "+210%" },
        { metric: "Time-to-Value", value: "-75%" },
        { metric: "Expansion Revenue", value: "+$240K ARR" },
      ],
      technologies: ["PostHog", "Intercom", "Zapier", "Custom AI"],
      slug: "b2b-onboarding-optimization",
    },
  ],
};

const faqData = {
  title: "Frequently Asked Questions",
  faqs: [
    {
      question: "How quickly can you reduce our churn rate?",
      answer:
        "Most clients see measurable churn reduction within 60-90 days of implementing health scoring and intervention workflows. Average reduction is 40-60% within 6 months. Results depend on current churn rate, root causes (product vs. onboarding vs. support), and how quickly you can act on alerts.",
    },
    {
      question: "What data do you need to build a health score?",
      answer:
        "We integrate with your product analytics (Mixpanel, Amplitude), CRM (Salesforce, HubSpot), support (Zendesk, Intercom), and billing (Stripe) to pull: login frequency, feature usage, API calls, support ticket volume, NPS scores, payment health, and any custom events you track. We can work with limited data and improve over time.",
    },
    {
      question: "Can the AI chatbot handle complex technical questions?",
      answer:
        "Our AI chatbots excel at tier-1 support (account info, billing, basic troubleshooting, documentation lookup). For complex technical issues, the bot intelligently hands off to human agents with full conversation context. We train the AI on your knowledge base, past tickets, and product docs. Typical tier-1 resolution rate: 70-80%.",
    },
    {
      question: "How do you measure success of CS automation?",
      answer:
        "We track: MRR churn rate, logo churn rate, NRR (net revenue retention), GRR (gross revenue retention), time-to-activate, onboarding completion %, support ticket volume, CSAT/NPS scores, CS team capacity (accounts per CSM), expansion revenue, and time-to-resolution. We set baseline metrics and review monthly progress.",
    },
    {
      question: "Do you integrate with our existing CS platform?",
      answer:
        "Yes. We integrate with ChurnZero, Gainsight, Totango, Vitally, and other CS platforms via APIs. If you don't have a CS platform, we can build a custom dashboard or help you choose and implement the right tool for your stage and budget.",
    },
    {
      question: "What happens after the initial implementation?",
      answer:
        "We provide 30 days of post-launch optimization: refining health score weights, improving chatbot responses, A/B testing workflows, and training your team. Many clients continue with monthly retainers for ongoing optimization, new playbooks, additional integrations, and quarterly business reviews.",
    },
  ],
};

const ctaData = {
  title: "Ready to Reduce Churn and Scale Your CS Team?",
  description:
    "Let's audit your current customer success process and build a roadmap to reduce churn by 60%+",
  primaryCTA: {
    text: "Get Free CS Audit",
    href: "/contact",
  },
  secondaryCTA: {
    text: "View Success Stories",
    href: "/case-studies",
  },
};

export default function CustomerSuccessPage() {
  return (
    <main>
      <ServiceHero {...heroData} />
      <ProblemSolution {...problemSolutionData} />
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
