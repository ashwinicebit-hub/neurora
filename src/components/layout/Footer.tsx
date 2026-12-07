import Link from "next/link";
import { contactConfig } from "@/config/contact";
import {
  footerCourseCategories,
  footerQuickLinks,
  legalLinks,
} from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#1C1B19] text-[#F8F6F1] border-t border-[#2E2C28]">
      {/* Final Editorial CTA Banner */}
      <div className="border-b border-[#2E2C28]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E6B85C]">
              Admissions & Counselling
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to Learn What Comes Next?
            </h2>
            <p className="mt-2 text-sm text-[#B8B2A6] sm:text-base">
              Speak with an academic counsellor to map out the right AI program for
              your background and career goals.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#counselling"
              className="inline-flex items-center gap-2 rounded-sm bg-[#F26A38] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#DC5726]"
            >
              Book Free Counselling
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-sm border border-[#F8F6F1]/25 px-6 py-3.5 text-sm font-medium text-[#F8F6F1] transition-colors hover:border-[#F8F6F1] hover:bg-[#F8F6F1]/5"
            >
              Explore Courses
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Brand Column */}
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-xs bg-[#F26A38]"
            />
            <span className="font-display text-2xl font-bold tracking-tight">
              {siteConfig.brandName}
            </span>
          </Link>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[#E6B85C]">
            {siteConfig.tagline}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B8B2A6]">
            {siteConfig.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {contactConfig.socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm border border-[#2E2C28] bg-[#24221F] px-3 py-1.5 text-xs font-medium text-[#EAE5DB] transition-colors hover:border-[#F26A38] hover:text-[#F26A38]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#E6B85C]">
            Navigation
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {footerQuickLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[#B8B2A6] transition-colors hover:text-[#F8F6F1]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Course Categories */}
        <div className="lg:col-span-3">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#E6B85C]">
            Training Programs
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {footerCourseCategories.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[#B8B2A6] transition-colors hover:text-[#F8F6F1]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Details */}
        <div className="lg:col-span-3">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#E6B85C]">
            Campus & Admissions
          </h3>
          <ul className="mt-4 space-y-3.5 text-sm text-[#B8B2A6]">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F26A38]" aria-hidden="true" />
              <span>
                {contactConfig.addressLine1}
                <br />
                {contactConfig.addressLine2}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#F26A38]" aria-hidden="true" />
              <a
                href={contactConfig.phoneHref}
                className="transition-colors hover:text-[#F8F6F1]"
              >
                {contactConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#F26A38]" aria-hidden="true" />
              <a
                href={contactConfig.emailHref}
                className="transition-colors hover:text-[#F8F6F1]"
              >
                {contactConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#2E2C28]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-[#9C968A] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © {currentYear} {siteConfig.fullName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#F8F6F1]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
