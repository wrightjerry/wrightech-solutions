import fs from "fs"
import path from "path"
import matter from "gray-matter"

export interface CaseStudy {
  slug: string
  title: string
  summary: string
  industry: string
  services: string[]
  stack: string[]
  problem: string
  approach: string
  solution: string
  results: {
    metric: string
    value: string
    description?: string
  }[]
  testimonial?: {
    content: string
    author: string
    role: string
    company: string
    avatar?: string
  }
  timeline: string
  images: string[]
  content: string
}

const caseStudiesDirectory = path.join(process.cwd(), "content/case-studies")

export async function getAllCaseStudies(): Promise<CaseStudy[]> {
  try {
    const fileNames = fs.readdirSync(caseStudiesDirectory)
    const caseStudies = fileNames
      .filter((name) => name.endsWith(".mdx"))
      .map((name) => {
        const fullPath = path.join(caseStudiesDirectory, name)
        const fileContents = fs.readFileSync(fullPath, "utf8")
        const { data, content } = matter(fileContents)

        return {
          slug: name.replace(/\.mdx$/, ""),
          ...data,
          content,
        } as CaseStudy
      })

    return caseStudies.sort((a, b) => a.title.localeCompare(b.title))
  } catch (error) {
    console.error("Error reading case studies:", error)
    return []
  }
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  try {
    const fullPath = path.join(caseStudiesDirectory, `${slug}.mdx`)
    const fileContents = fs.readFileSync(fullPath, "utf8")
    const { data, content } = matter(fileContents)

    return {
      slug,
      ...data,
      content,
    } as CaseStudy
  } catch (error) {
    console.error(`Error reading case study ${slug}:`, error)
    return null
  }
}

export function getUniqueIndustries(caseStudies: CaseStudy[]): string[] {
  const industries = caseStudies.map((study) => study.industry)
  return Array.from(new Set(industries)).sort()
}

export function getUniqueServices(caseStudies: CaseStudy[]): string[] {
  const services = caseStudies.flatMap((study) => study.services)
  return Array.from(new Set(services)).sort()
}
