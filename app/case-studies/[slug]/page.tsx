import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudy, getAllCaseStudies } from "@/lib/case-studies";
import { CaseStudyDetail } from "@/components/case-studies/case-study-detail";
import { CaseStudyResults } from "@/components/case-studies/case-study-results";
import { CaseStudyTestimonial } from "@/components/case-studies/case-study-testimonial";
import { CaseStudyCTA } from "@/components/case-studies/case-study-cta";

interface CaseStudyPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const caseStudies = await getAllCaseStudies();
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const caseStudy = await getCaseStudy(params.slug);

  if (!caseStudy) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: `${caseStudy.title} | Case Study | WRIGHTECH SOLUTIONS`,
    description: caseStudy.summary,
    keywords: [
      caseStudy.industry,
      ...caseStudy.services,
      ...caseStudy.stack,
      "Case Study",
      "AI Development",
      "Automation",
    ],
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const caseStudy = await getCaseStudy(params.slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <div className="flex flex-col">
      <CaseStudyDetail caseStudy={caseStudy} />
      <CaseStudyResults results={caseStudy.results} />
      {caseStudy.testimonial && (
        <CaseStudyTestimonial testimonial={caseStudy.testimonial} />
      )}
      <CaseStudyCTA />
    </div>
  );
}
