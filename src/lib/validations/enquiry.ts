import { z } from "zod";

/**
 * Validates Indian 10-digit mobile numbers, allowing optional +91, 0 prefix, spaces, or hyphens.
 */
export function normalizeIndianMobile(input: string): string {
  const digits = input.replace(/[^\d]/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be under 100 characters."),
  mobileNumber: z
    .string()
    .trim()
    .refine(
      (val) => /^[6-9]\d{9}$/.test(normalizeIndianMobile(val)),
      "Please enter a valid 10-digit Indian mobile number (starting with 6–9)."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  courseInterestedIn: z
    .string()
    .trim()
    .min(1, "Please select a course or counselling track."),
  qualification: z
    .string()
    .trim()
    .min(2, "Please enter your current education or qualification.")
    .max(120, "Qualification must be under 120 characters."),
  learningMode: z.enum(["Online", "Offline"], {
    message: "Please select your preferred learning mode.",
  }),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be under 1000 characters.")
    .optional(),
  // Honeypot spam protection field — must remain empty
  website: z.string().max(0, "Spam detected.").optional(),
});

export type EnquirySchemaInput = z.infer<typeof enquirySchema>;
