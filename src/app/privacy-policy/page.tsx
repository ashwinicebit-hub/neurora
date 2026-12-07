import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { contactConfig } from "@/config/contact";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy placeholder for ${siteConfig.fullName}.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F26A38]">
        Legal Documentation (Placeholder)
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#191919] sm:text-4xl">
        Privacy Policy
      </h1>
      <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#77736C]">
        <p>
          This is a placeholder Privacy Policy for {siteConfig.fullName}. In this
          demonstration build, the counselling and enquiry forms run in local demo
          mode and do not store or transmit personal information to an external
          server.
        </p>
        <p>
          Before launching in production, update this page with your verified
          data collection, storage, cookie, and student communication policies in
          accordance with applicable data protection laws.
        </p>
        <p>
          For privacy questions, contact{" "}
          <a href={contactConfig.emailHref} className="text-[#F26A38] underline">
            {contactConfig.email}
          </a>
          .
        </p>
      </div>
    </article>
  );
}
