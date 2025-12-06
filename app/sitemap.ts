import type { MetadataRoute } from "next";
import { getAllCaseStudies, type CaseStudy } from "@/lib/case-studies";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://wrightech.io";

  // Static pages
  const staticPages = [
    "",
    "/about",
    "/services/saas-platform",
    "/services/customer-success",
    "/services/integrations",
    "/case-studies",
    "/pricing",
    "/process",
    "/tech-stack",
    "/contact",
    "/legal/privacy",
    "/legal/terms",
  ];

  const staticRoutes = staticPages.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // Dynamic case studies
  const caseStudies = await getAllCaseStudies();
  const caseStudyRoutes = caseStudies.map((study: CaseStudy) => ({
    url: `${baseUrl}/case-studies/${study.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...caseStudyRoutes];
}
