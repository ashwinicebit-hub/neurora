"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SceneFallback } from "./SceneFallback";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

function subscribeMedia(callback: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  window.addEventListener("resize", callback);
  return () => {
    mql.removeEventListener("change", callback);
    window.removeEventListener("resize", callback);
  };
}

function getShouldRender3D(): boolean {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isDesktop = window.innerWidth >= 768;
  const hasEnoughCores =
    typeof navigator.hardwareConcurrency !== "number" ||
    navigator.hardwareConcurrency > 2;
  return !reducedMotion && isDesktop && hasEnoughCores;
}

export function HeroVisualWrapper() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldRender3D = useSyncExternalStore(
    subscribeMedia,
    getShouldRender3D,
    () => false
  );
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !shouldRender3D) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldRender3D]);

  return (
    <div
      ref={containerRef}
      className="h-[320px] w-full sm:h-[380px] lg:h-[480px]"
    >
      {shouldRender3D ? <HeroScene isVisible={isVisible} /> : <SceneFallback />}
    </div>
  );
}
