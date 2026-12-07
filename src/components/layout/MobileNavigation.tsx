"use client";

import Link from "next/link";
import { useEffect } from "react";
import { NavLink } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { ArrowUpRight, X } from "lucide-react";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLink[];
}

export function MobileNavigation({
  isOpen,
  onClose,
  links,
}: MobileNavigationProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div
        className="fixed inset-0 bg-[#191919]/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between bg-[#F8F6F1] p-6 shadow-2xl border-l border-[#E2DDD3]">
        <div>
          <div className="flex items-center justify-between border-b border-[#E2DDD3] pb-4">
            <div>
              <span className="font-display text-xl font-bold tracking-tight text-[#191919]">
                {siteConfig.brandName}
              </span>
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#77736C]">
                School of AI
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#E2DDD3] text-[#191919] hover:bg-[#EFECE5]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="mt-8 flex flex-col gap-1">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="group flex items-center justify-between rounded-sm px-3 py-3.5 text-lg font-medium text-[#191919] transition-colors hover:bg-[#EFECE5]"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#F26A38]">
                    0{index + 1}
                  </span>
                  <span>{link.label}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#77736C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F26A38]" />
              </Link>
            ))}
          </nav>
        </div>

        <div className="space-y-3 border-t border-[#E2DDD3] pt-6">
          <Link
            href="/courses"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#F26A38] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#DC5726]"
          >
            Explore Courses
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/#counselling"
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-sm border border-[#191919]/25 px-5 py-3 text-sm font-medium text-[#191919] transition-colors hover:bg-[#EFECE5]"
          >
            Book Free Counselling
          </Link>
        </div>
      </div>
    </div>
  );
}
