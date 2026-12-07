"use client";

import Link from "next/link";
import { getWhatsAppUrl } from "@/lib/utils";
import { MessageCircle, PhoneCall } from "lucide-react";

export function FloatingConversionBar() {
  return (
    <>
      {/* Floating WhatsApp Button (Desktop & Mobile above sticky bar) */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with NEURORA admissions on WhatsApp"
        className="fixed bottom-20 right-4 z-30 flex items-center gap-2 rounded-full border border-[#191919]/15 bg-[#191919] px-4 py-3 text-xs font-medium text-[#F8F6F1] shadow-lg transition-all hover:bg-[#F26A38] hover:scale-105 sm:bottom-6 sm:right-6 sm:text-sm"
      >
        <MessageCircle className="h-4 w-4 text-[#E6B85C]" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
        <span className="sm:hidden">WhatsApp</span>
      </a>

      {/* Sticky Mobile Bottom CTA Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E2DDD3] bg-[#F8F6F1]/95 px-4 py-2.5 backdrop-blur-md sm:hidden">
        <div className="flex items-center gap-2">
          <Link
            href="/#counselling"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#F26A38] px-3 py-2.5 text-xs font-semibold text-white"
          >
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            Free Counselling
          </Link>
          <Link
            href="/courses"
            className="flex flex-1 items-center justify-center rounded-sm border border-[#191919]/25 bg-white px-3 py-2.5 text-xs font-semibold text-[#191919]"
          >
            Explore Courses
          </Link>
        </div>
      </div>
    </>
  );
}
