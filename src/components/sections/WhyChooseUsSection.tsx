import { whyChooseData } from "@/data/editorial";
import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function WhyChooseUsSection() {
  return (
    <SectionContainer id="why-neurora" variant="primary" className="border-b border-[#E2DDD3]">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Sticky Left Editorial Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              eyebrow="Why Choose NEURORA"
              title="Learn Differently. Think Bigger. Build Smarter."
              description="We designed every part of the NEURORA experience around clarity, live mentorship, and practical creation—without crowded lecture halls or outdated slide decks."
            />

            <div className="mt-8 rounded-sm border border-[#E2DDD3] bg-[#EFECE5] p-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F26A38]">
                Not Sure Where to Start?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#191919]">
                Book a 1-on-1 free counselling session to evaluate your current
                skill level and pick the right AI track.
              </p>
              <ButtonLink href="/#counselling" variant="primary" size="sm" className="mt-4">
                <span>Book Free Counselling</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Right Editorial Feature List */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-[#E2DDD3] border-y border-[#E2DDD3]">
            {whyChooseData.map((item) => (
              <div
                key={item.number}
                className="group grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <span className="font-mono text-sm font-semibold text-[#F26A38] sm:col-span-2">
                  {item.number}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-lg font-semibold text-[#191919] transition-colors group-hover:text-[#F26A38] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#77736C]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
