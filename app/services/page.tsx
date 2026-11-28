import type { Metadata } from "next";
import { site } from "@/content/site";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceTiles } from "@/components/ui/service-tiles";
import { Steps } from "@/components/ui/steps";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ seo: site.seo.services, path: "/services" });

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Services", path: "/services" }]}
        title={site.servicesPage.h1}
        lead={site.servicesPage.lead}
      />

      <Section className="pt-0 md:pt-0" aria-label="All services">
        <ServiceTiles headingLevel="h2" />
      </Section>

      <Section tone="alt" aria-labelledby="services-process-title">
        <SectionHeading
          id="services-process-title"
          size="md"
          title={site.process.title}
          description={site.process.description}
        />
        <Steps steps={site.process.steps} className="mt-14" />
      </Section>

      <FinalCta />
    </>
  );
}
