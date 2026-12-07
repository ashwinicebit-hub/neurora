"use client";

import { useEffect, useRef } from "react";
import { statsData } from "@/data/stats";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray<HTMLElement>("[data-stat-value]");
      counters.forEach((el) => {
        const target = Number(el.dataset.target || "0");
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val).toLocaleString("en-IN")}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Institute highlights"
      className="border-b border-[#E2DDD3] bg-[#EFECE5]"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
          {statsData.map((stat, idx) => (
            <div
              key={stat.id}
              className={
                idx < statsData.length - 1
                  ? "lg:border-r lg:border-[#191919]/10 lg:pr-6"
                  : ""
              }
            >
              <p
                data-stat-value
                data-target={stat.value}
                data-suffix={stat.suffix}
                className="font-display text-3xl font-bold tracking-tight text-[#191919] sm:text-4xl"
              >
                {stat.value.toLocaleString("en-IN")}
                {stat.suffix}
              </p>
              <p className="mt-1 text-sm font-medium text-[#191919]">
                {stat.label}
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#77736C]">
                {stat.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
