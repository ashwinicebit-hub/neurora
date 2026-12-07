"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { coursesData } from "@/data/courses";
import { CourseCategory } from "@/types";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";
import { CourseIcon } from "@/components/ui/CourseIcon";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, Clock, Layers } from "lucide-react";

const categories: Array<"All" | CourseCategory> = [
  "All",
  "Foundations",
  "Generative AI",
  "Engineering & Automation",
  "Data & Business",
];

interface CoursesSectionProps {
  showViewAllButton?: boolean;
}

export function CoursesSection({ showViewAllButton = true }: CoursesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | CourseCategory>("All");
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredCourses =
    activeCategory === "All"
      ? coursesData
      : coursesData.filter((course) => course.category === activeCategory);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      gsap.from("[data-course-card]", {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <SectionContainer id="courses" variant="secondary" className="border-b border-[#E2DDD3]">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeader
          eyebrow="Training Programs"
          title="Industry-Focused AI Courses"
          description="Structured programs for beginners, developers, analysts, and business leaders. Choose a track that matches your current background and goals."
        />
        {showViewAllButton ? (
          <ButtonLink href="/courses" variant="secondary" className="self-start lg:self-auto">
            <span>View All Courses</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        ) : null}
      </div>

      {/* Category Filter */}
      <div
        role="tablist"
        aria-label="Filter courses by category"
        className="mt-8 flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "cursor-pointer rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm",
                isActive
                  ? "border-[#191919] bg-[#191919] text-[#F8F6F1]"
                  : "border-[#E2DDD3] bg-[#FFFFFF] text-[#191919] hover:border-[#F26A38]"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Course Cards Grid */}
      <div
        ref={gridRef}
        className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
      >
        {filteredCourses.map((course) => (
          <article
            key={course.slug}
            data-course-card
            className="group flex flex-col justify-between rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#191919]/40 hover:shadow-md"
          >
            <div>
              {/* Top Meta */}
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#EFECE5] text-[#F26A38] transition-colors group-hover:bg-[#F26A38] group-hover:text-white">
                  <CourseIcon name={course.iconName} />
                </span>
                <span className="rounded-sm bg-[#EFECE5] px-2.5 py-1 font-mono text-[11px] font-medium text-[#191919]">
                  {course.category}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[#191919]">
                <Link
                  href={`/courses/${course.slug}`}
                  className="hover:text-[#F26A38] transition-colors"
                >
                  {course.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#77736C]">
                {course.shortDescription}
              </p>

              {/* Duration & Level */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-y border-[#E2DDD3] py-2.5 font-mono text-xs text-[#191919]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#F26A38]" aria-hidden="true" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-[#E6B85C]" aria-hidden="true" />
                  {course.level}
                </span>
              </div>

              {/* Key Learning Outcomes */}
              <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-[#77736C]">
                {course.outcomes.slice(0, 2).map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#F26A38]"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card Actions */}
            <div className="mt-6 grid grid-cols-2 gap-2 pt-2">
              <Link
                href={`/courses/${course.slug}`}
                className="inline-flex items-center justify-center rounded-sm border border-[#191919]/20 px-3 py-2 text-xs font-semibold text-[#191919] transition-colors hover:border-[#191919] hover:bg-[#EFECE5]"
              >
                Explore Course
              </Link>
              <Link
                href={`/?course=${encodeURIComponent(course.title)}#counselling`}
                className="inline-flex items-center justify-center rounded-sm bg-[#F26A38] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#DC5726]"
              >
                Enquire Now
              </Link>
            </div>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
