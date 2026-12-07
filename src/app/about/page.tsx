import type { Metadata } from "next";
import Link from "next/link";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { LeadFormSection } from "@/components/sections/LeadFormSection";

export const metadata: Metadata = {
  title: "About NEURORA — School of Artificial Intelligence",
  description:
    "Learn about NEURORA's practical AI teaching philosophy, mentor-led small cohorts, and career-focused curriculum.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <div className="border-b border-[#E2DDD3] bg-[#EFECE5] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-[#77736C]">
            <Link href="/" className="hover:text-[#F26A38]">
              Home
            </Link>{" "}
            / <span className="text-[#191919]">About</span>
          </nav>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#191919] sm:text-5xl">
            About NEURORA
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#77736C] sm:text-lg">
            Learn Intelligence. Build the Future. Discover how we structure AI
            education around real-world practice and honest mentorship.
          </p>
        </div>
      </div>

      <AboutSection />
      <WhyChooseUsSection />
      <LeadFormSection />
    </>
  );
}
