"use client";

import { useState } from "react";
import { testimonialsData } from "@/data/testimonials";
import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((i) => (i === 0 ? testimonialsData.length - 1 : i - 1));
  };

  const next = () => {
    setActiveIndex((i) => (i === testimonialsData.length - 1 ? 0 : i + 1));
  };

  const current = testimonialsData[activeIndex];

  return (
    <SectionContainer id="testimonials" variant="primary" className="border-b border-[#E2DDD3]">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeader
          eyebrow="Student Voices (Demo Content)"
          title="What Learners Say About Training at NEURORA."
          description="Sample student feedback illustrating the cohort experience. Demo content until replaced with verified alumni reviews."
        />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] text-[#191919] transition-colors hover:border-[#191919] hover:bg-[#EFECE5]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] text-[#191919] transition-colors hover:border-[#191919] hover:bg-[#EFECE5]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Active Highlight Card + Grid Preview */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-sm border border-[#E2DDD3] bg-[#1C1B19] p-8 text-[#F8F6F1] lg:col-span-7 sm:p-10">
          <div className="flex items-center justify-between">
            <Quote className="h-7 w-7 text-[#F26A38]" aria-hidden="true" />
            <span className="rounded-sm border border-[#2E2C28] bg-[#24221F] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#E6B85C]">
              Sample Demo Testimonial
            </span>
          </div>

          <blockquote className="mt-6 font-display text-xl font-medium leading-relaxed sm:text-2xl">
            “{current.quote}”
          </blockquote>

          <div className="mt-8 flex items-center gap-4 border-t border-[#2E2C28] pt-6">
            <div
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F26A38] font-display text-sm font-bold text-white"
            >
              {current.initials}
            </div>
            <div>
              <p className="font-semibold text-[#F8F6F1]">{current.name}</p>
              <p className="text-xs text-[#B8B2A6]">
                {current.course} • {current.role}
              </p>
            </div>
          </div>
        </div>

        {/* Selector List */}
        <div className="flex flex-col gap-3 lg:col-span-5">
          {testimonialsData.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer rounded-sm border p-4 text-left transition-all ${
                  isSelected
                    ? "border-[#F26A38] bg-[#FFFFFF] shadow-xs"
                    : "border-[#E2DDD3] bg-[#EFECE5]/60 hover:bg-[#FFFFFF]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-[#191919]">
                    {item.name}
                  </span>
                  <span className="font-mono text-[11px] text-[#F26A38]">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#77736C]">{item.course}</p>
              </button>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
}
