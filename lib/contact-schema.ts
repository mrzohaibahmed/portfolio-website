import { z } from "zod";
import { budgets, projectTypes } from "@/content/site";

/** Shared by the contact form (client) and the API route (server). */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Please keep your name under 80 characters.")
    .regex(/^[^\r\n<>]+$/, "Please remove special characters from your name."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "That email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  whatsapp: z
    .string()
    .trim()
    .regex(/^$|^\+?[0-9][0-9\s()-]{6,19}$/, "Please enter a valid number with country code, e.g. +44 7700 900123.")
    .default(""),
  projectType: z.enum(projectTypes, "Please choose a project type."),
  budget: z.enum(budgets, "Please choose a budget range."),
  message: z
    .string()
    .trim()
    .min(20, "Please share a bit more detail (at least 20 characters).")
    .max(5000, "Please keep your message under 5,000 characters."),
  /** Honeypot: hidden from humans. Bots that fill it are silently ignored. */
  website: z.string().max(500).optional(),
});

export type ContactFormInput = z.input<typeof contactSchema>;
export type ContactFormData = z.output<typeof contactSchema>;

/** Shape of every JSON response from /api/contact. */
export type ContactApiResponse =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Partial<Record<keyof ContactFormData, string[]>> };
