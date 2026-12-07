import Link from "next/link";
import { cn } from "@/lib/utils";
import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "outlineLight" | "yellow" | "ghost";
type Size = "sm" | "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2 font-medium tracking-tight transition-all duration-200 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26A38] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer select-none";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[#F26A38] text-white hover:bg-[#DC5726] active:translate-y-[1px] shadow-sm",
  secondary:
    "bg-[#191919] text-[#F8F6F1] hover:bg-[#2E2C28] active:translate-y-[1px]",
  outline:
    "border border-[#191919]/25 text-[#191919] bg-transparent hover:border-[#191919] hover:bg-[#EFECE5]/60",
  outlineLight:
    "border border-[#F8F6F1]/30 text-[#F8F6F1] bg-transparent hover:border-[#F8F6F1] hover:bg-[#F8F6F1]/10",
  yellow:
    "bg-[#E6B85C] text-[#191919] hover:bg-[#D9A949] active:translate-y-[1px]",
  ghost:
    "text-[#191919] hover:bg-[#EFECE5]",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-2 text-xs sm:text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-sm sm:text-base",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  external?: boolean;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  external,
  ...props
}: ButtonLinkProps) {
  const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
