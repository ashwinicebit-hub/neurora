import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions placeholder for ${siteConfig.fullName}.`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F26A38]">
        Legal Documentation (Placeholder)
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#191919] sm:text-4xl">
        Terms & Conditions
      </h1>
      <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#77736C]">
        <p>
          This is a placeholder Terms & Conditions page for {siteConfig.fullName}.
          All course outlines, sample statistics, and demo testimonials shown on
          this site are for illustrative purposes until replaced with verified
          institute records.
        </p>
        <p>
          {siteConfig.brandName} provides educational training and career
          preparation guidance, and does not guarantee job placements or
          specific salary outcomes.
        </p>
      </div>
    </article>
  );
}
