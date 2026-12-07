"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { CheckCircle2 } from "lucide-react";

function LeadFormWithQuery() {
  const searchParams = useSearchParams();
  const courseParam = searchParams.get("course") || "";

  return <EnquiryForm defaultCourse={courseParam} />;
}

const counsellingBenefits = [
  "Personalized course recommendation based on your background",
  "Clear overview of upcoming Online & Offline batch schedules",
  "Guidance on non-technical vs technical AI career pathways",
  "Complete fee structure & installment options walkthrough",
];

export function LeadFormSection() {
  return (
    <SectionContainer id="counselling" variant="primary" className="border-b border-[#E2DDD3]">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left: Conversion Copy */}
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Free Career Counselling"
            title="Your AI Journey Starts With One Conversation."
            description="Not sure which AI course is right for you? Talk to our academic counsellor and find the perfect learning path."
          />

          <ul className="mt-8 space-y-3.5">
            {counsellingBenefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-sm text-[#191919]">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F26A38]"
                  aria-hidden="true"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-sm border border-[#E2DDD3] bg-[#EFECE5] p-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F26A38]">
              Zero Pressure Guarantee
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#77736C]">
              Our academic counselling sessions are genuinely advisory—designed to
              help you choose the right skill track, even if you are just
              starting to explore AI.
            </p>
          </div>
        </div>

        {/* Right: Validated Lead Form */}
        <div className="lg:col-span-7">
          <Suspense fallback={<EnquiryForm />}>
            <LeadFormWithQuery />
          </Suspense>
        </div>
      </div>
    </SectionContainer>
  );
}
