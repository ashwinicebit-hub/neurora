import { EnquiryFormData, EnquiryResponse } from "@/types";

/**
 * Modular mock enquiry submission service.
 * Replace the body of `submitEnquiry` with a real `fetch("/api/enquiries", ...)`
 * or CRM webhook call when connecting a backend database/email provider.
 *
 * NOTE: This mock service does NOT store or transmit personal data.
 */
export async function submitEnquiry(data: EnquiryFormData): Promise<EnquiryResponse> {
  // Honeypot check: silently reject automated bots without exposing internals
  if (data.website && data.website.trim().length > 0) {
    return {
      success: false,
      message: "Unable to process submission. Please try again.",
      isMock: true,
    };
  }

  // Simulate realistic network latency
  await new Promise((resolve) => setTimeout(resolve, 900));

  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const referenceId = `NR-${new Date().getFullYear()}-${randomCode}`;

  return {
    success: true,
    referenceId,
    isMock: true,
    message: `Demo submission received for ${data.fullName} (${data.courseInterestedIn} — ${data.learningMode}). No data was stored or sent; connect a backend API in enquiry.service.ts for production use.`,
  };
}
