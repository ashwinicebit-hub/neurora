"use client";

import { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { ButtonLink } from "@/components/ui/Button";
import { HeroVisualWrapper } from "@/components/three/HeroVisualWrapper";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-stagger]", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden border-b border-[#E2DDD3] bg-[#F8F6F1] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Editorial Content */}
        <div className="lg:col-span-7">
          <div
            data-hero-stagger
            className="inline-flex items-center gap-2 rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#191919]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#F26A38]" aria-hidden="true" />
            <span>NEURORA — School of Artificial Intelligence</span>
          </div>

          <h1
            data-hero-stagger
            className="mt-6 font-display text-4xl font-bold tracking-tight text-[#191919] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
          >
            THE FUTURE IS INTELLIGENT.{" "}
            <span className="text-[#F26A38]">YOUR SKILLS</span> SHOULD BE TOO.
          </h1>

          <p
            data-hero-stagger
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#77736C] sm:text-lg"
          >
            Discover the power of Artificial Intelligence with industry-focused
            training, real-world projects, and expert mentorship. Build skills
            that move your career forward.
          </p>

          <div
            data-hero-stagger
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <ButtonLink href="/#courses" variant="primary" size="lg">
              <span>Explore Our Courses</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/#counselling" variant="outline" size="lg">
              Book Free Counselling
            </ButtonLink>
          </div>

          {/* Trust Indicator */}
          <div
            data-hero-stagger
            className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E2DDD3] pt-6 font-mono text-xs uppercase tracking-[0.12em] text-[#77736C]"
          >
            <span className="text-[#191919] font-medium">Practical Learning</span>
            <span aria-hidden="true" className="text-[#F26A38]">•</span>
            <span className="text-[#191919] font-medium">Industry Projects</span>
            <span aria-hidden="true" className="text-[#F26A38]">•</span>
            <span className="text-[#191919] font-medium">Career-Focused Training</span>
          </div>
        </div>

        {/* Right 3D / Geometric Neural Centerpiece */}
        <div className="lg:col-span-5" data-hero-stagger>
          <HeroVisualWrapper />
        </div>
      </div>
    </section>
  );
}
