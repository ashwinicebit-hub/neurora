import { contactConfig } from "@/config/contact";
import { getWhatsAppUrl } from "@/lib/utils";
import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";
import { ButtonLink } from "@/components/ui/Button";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export function ContactSection() {
  return (
    <SectionContainer id="contact" variant="secondary">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Contact Cards */}
        <div className="lg:col-span-6">
          <SectionHeader
            eyebrow="Contact & Campus"
            title="Visit or Reach Out to Our Admissions Desk."
            description="Connect with us by phone, email, or WhatsApp—or schedule a campus visit for an in-person counselling session."
          />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-5">
              <MapPin className="h-5 w-5 text-[#F26A38]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-sm font-semibold text-[#191919]">
                Institute Address
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#77736C]">
                {contactConfig.addressLine1}
                <br />
                {contactConfig.addressLine2}
              </p>
            </div>

            <div className="rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-5">
              <Clock className="h-5 w-5 text-[#F26A38]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-sm font-semibold text-[#191919]">
                Working Hours
              </h3>
              <ul className="mt-1.5 space-y-1 text-xs text-[#77736C]">
                {contactConfig.workingHours.map((item) => (
                  <li key={item.days}>
                    <span className="font-medium text-[#191919]">{item.days}:</span>{" "}
                    {item.hours}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-5">
              <Phone className="h-5 w-5 text-[#F26A38]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-sm font-semibold text-[#191919]">
                Phone Enquiries
              </h3>
              <a
                href={contactConfig.phoneHref}
                className="mt-1.5 block text-xs font-medium text-[#77736C] hover:text-[#F26A38]"
              >
                {contactConfig.phoneDisplay}
              </a>
            </div>

            <div className="rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-5">
              <Mail className="h-5 w-5 text-[#F26A38]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-sm font-semibold text-[#191919]">
                Admissions Email
              </h3>
              <a
                href={contactConfig.emailHref}
                className="mt-1.5 block break-all text-xs font-medium text-[#77736C] hover:text-[#F26A38]"
              >
                {contactConfig.email}
              </a>
            </div>
          </div>

          <div className="mt-6">
            <ButtonLink href={getWhatsAppUrl()} external variant="secondary" size="md">
              <MessageCircle className="h-4 w-4 text-[#E6B85C]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </ButtonLink>
          </div>
        </div>

        {/* Right: Google Maps Integration Placeholder */}
        <div className="flex flex-col justify-between rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-6 lg:col-span-6">
          <div className="bg-editorial-grid relative flex min-h-[280px] flex-1 flex-col items-center justify-center rounded-sm border border-dashed border-[#191919]/25 bg-[#F8F6F1] p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F26A38]/15 text-[#F26A38]">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="mt-4 font-display text-lg font-semibold text-[#191919]">
              Google Maps Integration Placeholder
            </p>
            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#77736C]">
              {contactConfig.mapCoordinates.label} (Lat:{" "}
              {contactConfig.mapCoordinates.lat}, Lng:{" "}
              {contactConfig.mapCoordinates.lng}). Replace with your verified
              Google Maps Embed iframe in production.
            </p>
            <a
              href={`https://maps.google.com/?q=${contactConfig.mapCoordinates.lat},${contactConfig.mapCoordinates.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center rounded-sm border border-[#191919]/20 bg-white px-4 py-2 text-xs font-medium text-[#191919] transition-colors hover:border-[#F26A38] hover:text-[#F26A38]"
            >
              Open Sample Coordinates in Maps
            </a>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
