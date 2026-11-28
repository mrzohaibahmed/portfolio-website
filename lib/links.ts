import { site } from "@/content/site";

/*
 * Contact links. Server-side only (keeps site copy out of client JS).
 * Env vars override content/site.ts and are read at build time — redeploy after changing them.
 */

/** WhatsApp number, digits only with country code. WHATSAPP_NUMBER overrides content/site.ts. */
export const whatsappNumber = (process.env.WHATSAPP_NUMBER || site.contactDetails.whatsappNumber).replace(/\D/g, "");

/** How the number is shown on the page. WHATSAPP_DISPLAY overrides; defaults to "+<number>" when only WHATSAPP_NUMBER is set. */
export const whatsappDisplay =
  process.env.WHATSAPP_DISPLAY ||
  (process.env.WHATSAPP_NUMBER ? `+${whatsappNumber}` : site.contactDetails.whatsappDisplay);

/** wa.me deep link with an optional prefilled message. */
export function whatsappLink(message: string = site.contactDetails.whatsappMessage): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject = "Project enquiry"): string {
  return `mailto:${site.contactDetails.email}?subject=${encodeURIComponent(subject)}`;
}
