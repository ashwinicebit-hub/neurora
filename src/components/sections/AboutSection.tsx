import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, Check } from "lucide-react";

const pillars = [
  {
    title: "Conceptual Clarity First",
    detail: "Understand why models and prompts behave the way they do before touching tools.",
  },
  {
    title: "Practical Implementation",
    detail: "Every module translates theory into working scripts, workflows, or prototypes.",
  },
  {
    title: "Mentor-Led Learning",
    detail: "Direct feedback from AI practitioners who guide your architecture and debugging.",
  },
  {
    title: "Career-Focused Education",
    detail: "Build demonstrable projects and portfolio artifacts aligned with industry needs.",
  },
];

export function AboutSection() {
  return (
    <SectionContainer id="about" variant="primary" className="border-b border-[#E2DDD3]">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-6">
          <SectionHeader
            eyebrow="About NEURORA"
            title="More Than Learning. It's About Building What's Next."
            description="At NEURORA, we believe Artificial Intelligence is not just the future of technology; it is a skill that will shape every industry. Our training approach combines conceptual understanding, practical implementation, and real-world problem-solving."
          />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F26A38]/15 text-[#F26A38]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-[#191919]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#77736C]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/about" variant="secondary">
              <span>Our Teaching Philosophy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/#counselling" variant="outline">
              Talk to a Counsellor
            </ButtonLink>
          </div>
        </div>

        {/* Right: Editorial Studio Composition */}
        <div className="lg:col-span-6">
          <div className="relative rounded-sm border border-[#E2DDD3] bg-[#1C1B19] p-6 text-[#F8F6F1] sm:p-10">
            <div className="bg-editorial-grid-dark absolute inset-0 opacity-60" />
            <div className="relative z-10">
              <div className="flex items-center justify-between border-b border-[#2E2C28] pb-4 font-mono text-xs uppercase tracking-[0.16em] text-[#E6B85C]">
                <span>STUDIO METHODOLOGY</span>
                <span>01 // 03</span>
              </div>

              <blockquote className="mt-8 font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
                “We don’t train passive tool users. We mentor builders who can
                reason with AI, ship reliable workflows, and adapt as models
                evolve.”
              </blockquote>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#2E2C28] pt-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#9C968A]">
                    Format
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#F8F6F1]">
                    Live + Labs
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#9C968A]">
                    Cohorts
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#F8F6F1]">
                    Small Batches
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#9C968A]">
                    Focus
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#E6B85C]">
                    Applied AI
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
