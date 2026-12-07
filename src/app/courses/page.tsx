import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { CoursesSection } from "@/components/sections/CoursesSection";
import { LeadFormSection } from "@/components/sections/LeadFormSection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "All AI Courses & Certification Programs",
  description:
    "Explore practical AI courses at NEURORA: AI Fundamentals, Generative AI Mastery, Prompt Engineering, Machine Learning, AI Automation & Agents, Python for AI, Data Science, and AI for Business.",
  alternates: {
    canonical: "/courses",
  },
};

export default function CoursesPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Courses",
        item: `${siteConfig.url}/courses`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="border-b border-[#E2DDD3] bg-[#F8F6F1] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-[#77736C]">
            <Link href="/" className="hover:text-[#F26A38]">
              Home
            </Link>{" "}
            / <span className="text-[#191919]">Courses</span>
          </nav>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#191919] sm:text-5xl">
            Artificial Intelligence Training Programs
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#77736C] sm:text-lg">
            Choose from beginner-friendly foundational tracks, specialized
            generative AI programs, or engineering-focused Machine Learning and
            automation cohorts.
          </p>
        </div>
      </div>

      <CoursesSection showViewAllButton={false} />
      <LeadFormSection />
    </>
  );
}
