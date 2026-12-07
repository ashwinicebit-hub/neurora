"use client";

import { useState } from "react";
import { faqsData } from "@/data/faqs";
import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(faqsData[0].id);

  return (
    <SectionContainer id="faq" variant="secondary" className="border-b border-[#E2DDD3]">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeader
            eyebrow="FAQ"
            title="Frequently Asked Questions."
            description="Clear answers on eligibility, course durations, practical projects, and admissions."
          />
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-[#E2DDD3] rounded-sm border border-[#E2DDD3] bg-[#FFFFFF]">
            {faqsData.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F8F6F1]/70 sm:px-6 sm:py-5"
                  >
                    <span className="font-display text-base font-semibold text-[#191919] sm:text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-[#F26A38] transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`${faq.id}-panel`}
                    hidden={!isOpen}
                    className="px-5 pb-5 text-sm leading-relaxed text-[#77736C] sm:px-6"
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
