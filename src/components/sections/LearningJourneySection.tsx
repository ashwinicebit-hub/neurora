"use client";

import { useEffect, useRef } from "react";
import { learningJourneyData } from "@/data/editorial";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";

export function LearningJourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      gsap.from("[data-journey-step]", {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <SectionContainer id="journey" variant="dark" className="border-b border-[#2E2C28]">
      <SectionHeader
        eyebrow="Learning Journey"
        title="From Curiosity to Applied AI Capability."
        description="A structured five-stage progression that takes you from foundational understanding to building real-world AI systems."
        dark
      />

      <div
        ref={containerRef}
        className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5"
      >
        {learningJourneyData.map((item) => (
          <div
            key={item.step}
            data-journey-step
            className="relative flex flex-col justify-between rounded-sm border border-[#2E2C28] bg-[#24221F] p-6 transition-colors hover:border-[#F26A38]/60"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-bold text-[#F26A38]">
                  {item.step}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#E6B85C]" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-[#F8F6F1]">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#E6B85C]">
                {item.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#B8B2A6]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
