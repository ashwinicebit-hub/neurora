"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { headerNavLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          scrolled
            ? "border-b border-[#E2DDD3] bg-[#F8F6F1]/95 backdrop-blur-md shadow-xs"
            : "border-b border-transparent bg-[#F8F6F1]/75 backdrop-blur-xs"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
          {/* Left: Brand Wordmark */}
          <Link
            href="/"
            className="group flex flex-col focus-visible:outline-2 focus-visible:outline-[#F26A38]"
          >
            <span className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-[#191919] sm:text-2xl">
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-xs bg-[#F26A38] transition-transform duration-300 group-hover:rotate-45"
              />
              {siteConfig.brandName}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#77736C] sm:block">
              School of Artificial Intelligence
            </span>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {headerNavLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-sm font-medium text-[#191919]/85 transition-colors hover:text-[#F26A38] py-1"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: CTA + Animated Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/courses"
              className="hidden items-center gap-1.5 rounded-sm bg-[#191919] px-4 py-2.5 text-sm font-medium text-[#F8F6F1] transition-all hover:bg-[#F26A38] sm:inline-flex"
            >
              <span>Explore Courses</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] text-[#191919] transition-colors hover:bg-[#EFECE5] lg:hidden"
            >
              <span
                className={cn(
                  "block h-0.5 w-5 bg-[#191919] transition-transform duration-200",
                  mobileOpen && "translate-y-2 rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 bg-[#191919] transition-opacity duration-200",
                  mobileOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 bg-[#191919] transition-transform duration-200",
                  mobileOpen && "-translate-y-2 -rotate-45"
                )}
              />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={headerNavLinks}
      />
    </>
  );
}
