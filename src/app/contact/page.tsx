import type { Metadata } from "next";
import Link from "next/link";
import { LeadFormSection } from "@/components/sections/LeadFormSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact & Book Free AI Career Counselling",
  description:
    "Contact NEURORA – School of Artificial Intelligence for admissions, course details, batch schedules, and free academic counselling.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <div className="border-b border-[#E2DDD3] bg-[#EFECE5] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-[#77736C]">
            <Link href="/" className="hover:text-[#F26A38]">
              Home
            </Link>{" "}
            / <span className="text-[#191919]">Contact</span>
          </nav>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#191919] sm:text-5xl">
            Contact Admissions & Counselling
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#77736C] sm:text-lg">
            Have questions about our AI programs, prerequisites, or online and
            offline cohorts? Reach out to our team.
          </p>
        </div>
      </div>

      <LeadFormSection />
      <ContactSection />
    </>
  );
}
