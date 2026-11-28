import { site } from "@/content/site";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceTiles } from "@/components/ui/service-tiles";

/** Home-page services: large alternating tiles linking to each service page. */
export function Services() {
  const section = site.servicesSection;

  return (
    <Section id="services" aria-labelledby="services-title">
      <SectionHeading
        id="services-title"
        eyebrow={section.eyebrow}
        title={section.title}
        description={section.description}
      />
      <ServiceTiles className="mt-14 md:mt-20" />
    </Section>
  );
}
