import { contactConfig } from "@/config/contact";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || contactConfig.whatsappDefaultMessage);
  return `https://wa.me/${contactConfig.whatsappNumber}?text=${text}`;
}
