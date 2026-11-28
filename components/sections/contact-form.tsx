"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { ChevronDown, CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, fieldA11y, fieldControlClasses } from "@/components/ui/field";
import type { ContactApiResponse, ContactFormData, ContactFormInput } from "@/lib/contact-schema";
import { CONTACT_PREFILL_EVENT, takeStoredPrefill } from "@/lib/contact-prefill";
import { cn } from "@/lib/utils";

type Status = { state: "idle" } | { state: "success" } | { state: "error"; message: string };

const FIELD_NAMES = ["name", "email", "whatsapp", "projectType", "budget", "message"] as const;

type ContactResolver = Resolver<ContactFormInput, unknown, ContactFormData>;
let zodResolverPromise: Promise<ContactResolver> | null = null;

/**
 * The same Zod schema validates in the browser and on the server, but Zod and
 * the resolver are loaded on the first validation (first blur or submit), keeping
 * them out of the initial page load.
 */
const lazyZodResolver: ContactResolver = async (values, context, options) => {
  zodResolverPromise ??= Promise.all([import("@hookform/resolvers/zod"), import("@/lib/contact-schema")]).then(
    ([{ zodResolver }, { contactSchema }]) => zodResolver(contactSchema),
  );
  return (await zodResolverPromise)(values, context, options);
};

export interface ContactFormProps {
  projectTypes: readonly string[];
  budgets: readonly string[];
  successTitle: string;
  successMessage: string;
  /** mailto: link shown if sending fails. */
  emailHref: string;
}

export function ContactForm({ projectTypes, budgets, successTitle, successMessage, emailHref }: ContactFormProps) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput, unknown, ContactFormData>({
    resolver: lazyZodResolver,
    defaultValues: { name: "", email: "", whatsapp: "", message: "", website: "" },
    mode: "onTouched",
  });

  // "Get a quote" links pre-select the project type — from this page (event) or another page (storage).
  useEffect(() => {
    const prefill = (value: unknown) => {
      if (typeof value === "string" && projectTypes.includes(value)) {
        setValue("projectType", value as ContactFormInput["projectType"], { shouldDirty: true });
      }
    };
    prefill(takeStoredPrefill());

    const onPrefill = (event: Event) => {
      takeStoredPrefill(); // handled here, so drop the copy kept for cross-page navigation
      prefill((event as CustomEvent<unknown>).detail);
    };
    window.addEventListener(CONTACT_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(CONTACT_PREFILL_EVENT, onPrefill);
  }, [projectTypes, setValue]);

  // Move focus to the confirmation so screen-reader and keyboard users know it worked.
  useEffect(() => {
    if (status.state === "success") successHeadingRef.current?.focus();
  }, [status.state]);

  async function onSubmit(data: ContactFormData) {
    setStatus({ state: "idle" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json().catch(() => null)) as ContactApiResponse | null;

      if (response.ok && result?.ok) {
        reset();
        setStatus({ state: "success" });
        return;
      }

      if (result && !result.ok) {
        for (const name of FIELD_NAMES) {
          const message = result.fieldErrors?.[name]?.[0];
          if (message) setError(name, { type: "server", message });
        }
        setStatus({ state: "error", message: result.error });
        return;
      }
      setStatus({ state: "error", message: "Something went wrong. Please try again." });
    } catch {
      setStatus({ state: "error", message: "Network error. Please check your connection and try again." });
    }
  }

  if (status.state === "success") {
    return (
      <div role="status" className="flex flex-col items-center py-12 text-center md:py-16">
        <CircleCheck aria-hidden="true" className="size-14 text-link" strokeWidth={1.5} />
        <h3 ref={successHeadingRef} tabIndex={-1} className="mt-6 text-title outline-none">
          {successTitle}
        </h3>
        <p className="mt-3 max-w-md text-[17px] leading-relaxed text-muted">{successMessage}</p>
        <Button variant="secondary" className="mt-8" onClick={() => setStatus({ state: "idle" })}>
          Send another message
        </Button>
      </div>
    );
  }

  const selectClasses = cn(fieldControlClasses, "h-12 appearance-none pr-11");
  const whatsappHint = "Include your country code for a quicker reply.";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative" aria-describedby="contact-form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Name" error={errors.name?.message}>
          <input
            type="text"
            autoComplete="name"
            className={cn(fieldControlClasses, "h-12")}
            {...fieldA11y("contact-name", errors.name?.message)}
            {...register("name")}
          />
        </Field>

        <Field id="contact-email" label="Email" error={errors.email?.message}>
          <input
            type="email"
            autoComplete="email"
            inputMode="email"
            className={cn(fieldControlClasses, "h-12")}
            {...fieldA11y("contact-email", errors.email?.message)}
            {...register("email")}
          />
        </Field>

        <Field
          id="contact-whatsapp"
          label="WhatsApp"
          optional
          hint={whatsappHint}
          error={errors.whatsapp?.message}
          className="sm:col-span-2"
        >
          <input
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+1 555 123 4567"
            className={cn(fieldControlClasses, "h-12")}
            {...fieldA11y("contact-whatsapp", errors.whatsapp?.message, whatsappHint)}
            {...register("whatsapp")}
          />
        </Field>

        <Field id="contact-project-type" label="Project type" error={errors.projectType?.message}>
          <div className="relative">
            <select
              defaultValue=""
              className={selectClasses}
              {...fieldA11y("contact-project-type", errors.projectType?.message)}
              {...register("projectType")}
            >
              <option value="" disabled>
                Choose one…
              </option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
          </div>
        </Field>

        <Field id="contact-budget" label="Budget" error={errors.budget?.message}>
          <div className="relative">
            <select
              defaultValue=""
              className={selectClasses}
              {...fieldA11y("contact-budget", errors.budget?.message)}
              {...register("budget")}
            >
              <option value="" disabled>
                Choose a range…
              </option>
              {budgets.map((budget) => (
                <option key={budget} value={budget}>
                  {budget}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
          </div>
        </Field>

        <Field id="contact-message" label="Project details" error={errors.message?.message} className="sm:col-span-2">
          <textarea
            rows={6}
            placeholder="What are you building, who is it for, and when do you need it?"
            className={cn(fieldControlClasses, "min-h-40 resize-y py-3 leading-relaxed")}
            {...fieldA11y("contact-message", errors.message?.message)}
            {...register("message")}
          />
        </Field>
      </div>

      {/* Honeypot — invisible to people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {status.state === "error" ? (
        <div role="alert" className="mt-6 flex gap-3 rounded-2xl border border-danger/40 p-4 text-[15px] text-danger">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={2} />
          <p>
            {status.message}{" "}
            <a href={emailHref} className="font-semibold underline underline-offset-2">
              Email me directly
            </a>
            .
          </p>
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-form-note" className="text-sm text-muted">
          Your details are only used to reply to you.
        </p>
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <LoaderCircle aria-hidden="true" className="size-4 animate-spin motion-reduce:animate-none" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <Send aria-hidden="true" className="size-4" strokeWidth={2.25} />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
