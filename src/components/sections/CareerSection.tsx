import { careerPathsData } from "@/data/editorial";
import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, Compass } from "lucide-react";

export function CareerSection() {
  return (
    <SectionContainer id="career" variant="secondary" className="border-b border-[#E2DDD3]">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left: Overview & Honest Guidance */}
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Career Opportunities"
            title="Turn Your AI Skills Into Real Opportunities."
            description="Artificial Intelligence is creating demand across engineering, product, operations, and analytics. At NEURORA, we prepare you through hands-on project portfolios, code & prompt reviews, and structured interview readiness."
          />

          <div className="mt-6 rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-5">
            <div className="flex items-start gap-3">
              <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#F26A38]" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-[#77736C]">
                <p className="font-semibold text-[#191919]">
                  Our Commitment to Honest Career Prep
                </p>
                <p className="mt-1">
                  We focus on building genuine capability, verifiable projects,
                  and clear communication—without making unrealistic placement or
                  salary guarantees.
                </p>
              </div>
            </div>
          </div>

          <ButtonLink href="/#counselling" variant="primary" size="lg" className="mt-8">
            <span>Start Your AI Journey</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        {/* Right: 7 Career Paths */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {careerPathsData.map((path, index) => (
              <div
                key={path.title}
                className="rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-5 transition-colors hover:border-[#F26A38]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#F26A38]">
                    0{index + 1}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E6B85C]" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#191919]">
                  {path.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#77736C]">
                  {path.focus}
                </p>
                <p className="mt-3 border-t border-[#E2DDD3] pt-2.5 text-[11px] font-medium text-[#191919]">
                  Prep: <span className="font-normal text-[#77736C]">{path.preparation}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
