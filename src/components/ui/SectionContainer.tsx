import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionContainerProps {
  id?: string;
  variant?: "primary" | "secondary" | "dark";
  className?: string;
  children: ReactNode;
}

const bgMap = {
  primary: "bg-[#F8F6F1] text-[#191919]",
  secondary: "bg-[#EFECE5] text-[#191919]",
  dark: "bg-[#1C1B19] text-[#F8F6F1]",
};

export function SectionContainer({
  id,
  variant = "primary",
  className,
  children,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn("py-16 sm:py-20 lg:py-28", bgMap[variant], className)}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em]",
          dark ? "text-[#E6B85C]" : "text-[#F26A38]"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "inline-block h-1.5 w-1.5 rounded-full",
            dark ? "bg-[#E6B85C]" : "bg-[#F26A38]"
          )}
        />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={cn(
          "font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]",
          dark ? "text-[#F8F6F1]" : "text-[#191919]"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            dark ? "text-[#B8B2A6]" : "text-[#77736C]"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
