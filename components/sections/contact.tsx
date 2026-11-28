import type { ComponentType, SVGProps } from "react";
import { ChevronRight, Mail } from "lucide-react";
import { budgets, projectTypes, site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { LinkedInIcon, WhatsAppIcon } from "@/components/ui/brand-icons";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { mailtoLink, whatsappLink } from "@/lib/links";

interface ContactMethod {
  label: string;
  value: string;
  href: string;
  external: boolean;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const methods: ContactMethod[] = [
  { label: "Email", value: site.contactDetails.email, href: mailtoLink(), external: false, icon: Mail },
  {
    label: "WhatsApp",
    value: site.contactDetails.whatsappDisplay,
    href: whatsappLink(),
    external: true,
    icon: WhatsAppIcon,
  },
  {
    label: "LinkedIn",
    value: site.socials.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
    href: site.socials.linkedin,
    external: true,
    icon: LinkedInIcon,
  },
];

export function Contact() {
  const { contact, contactDetails } = site;

  return (
    <Section id="contact" aria-labelledby="contact-title">
      <SectionHeading id="contact-title" eyebrow={contact.eyebrow} title={contact.title} description={contact.description} />

      <div className="mt-14 grid gap-4 md:mt-20 lg:grid-cols-[1.6fr_1fr]">
        <Reveal className="min-w-0">
          <Card className="h-full p-6 sm:p-8 md:p-10">
            <ContactForm
              projectTypes={projectTypes}
              budgets={budgets}
              successTitle={contact.successTitle}
              successMessage={contact.successMessage}
              emailHref={mailtoLink()}
            />
          </Card>
        </Reveal>

        <Reveal delay={0.08} className="min-w-0">
          <aside aria-label="Other ways to reach me" className="flex h-full flex-col gap-4">
            {methods.map(({ label, value, href, external, icon: MethodIcon }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-4 rounded-[28px] bg-card p-6 transition-colors md:p-8"
              >
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                  <MethodIcon aria-hidden="true" className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">{label}</span>
                  <span className="block truncate text-[17px] font-semibold group-hover:text-link">{value}</span>
                </span>
                <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted" />
                {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
              </a>
            ))}
            <p className="px-2 text-sm text-muted">{contactDetails.responseTime}</p>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}
