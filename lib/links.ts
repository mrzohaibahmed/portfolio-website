import { site } from "@/content/site";

/** wa.me deep link with an optional prefilled message. Server-side use only (keeps site copy out of client JS). */
export function whatsappLink(message: string = site.contactDetails.whatsappMessage): string {
  const number = site.contactDetails.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject = "Project enquiry"): string {
  return `mailto:${site.contactDetails.email}?subject=${encodeURIComponent(subject)}`;
}
