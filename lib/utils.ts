import { site } from "@/content/site";

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** wa.me deep link with an optional prefilled message. */
export function whatsappLink(message: string = site.contactDetails.whatsappMessage): string {
  const number = site.contactDetails.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject = "Project enquiry"): string {
  return `mailto:${site.contactDetails.email}?subject=${encodeURIComponent(subject)}`;
}
