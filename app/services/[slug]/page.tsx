import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getProject, type Project } from "@/content/projects";
import { getService, serviceHref, services } from "@/content/services";
import { Reveal } from "@/components/motion/reveal";
import { FinalCta } from "@/components/sections/final-cta";
import { QuoteButton } from "@/components/sections/quote-link";
import { JsonLd } from "@/components/seo/json-ld";
import { Accordion } from "@/components/ui/accordion";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectCard } from "@/components/ui/project-card";
import { Lead, ProseSection } from "@/components/ui/prose";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Steps } from "@/components/ui/steps";
import { TextLink } from "@/components/ui/text-link";
import { faqJsonLd, serviceJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/utils";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? pageMetadata({ seo: service.seo, path: serviceHref(service.slug), ownImage: true }) : {};
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const relatedProjects = service.relatedProjects
    .map(getProject)
    .filter((project): project is Project => project !== undefined);
  const otherServices = services.filter((other) => other.slug !== service.slug);

  return (
    <>
      <JsonLd data={[serviceJsonLd(service), faqJsonLd(service.faqs)]} />

      <PageHeader
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.title, path: serviceHref(service.slug) },
        ]}
        eyebrow={service.title}
        title={service.h1}
        lead={service.tagline}
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <QuoteButton projectType={service.projectType} className="w-full sm:w-auto">
            Get a quote
          </QuoteButton>
          <Button href={whatsappLink()} external variant="secondary" size="lg" className="w-full sm:w-auto">
            <WhatsAppIcon className="size-5" />
            WhatsApp me
          </Button>
        </div>
      </PageHeader>

      {/* Main copy */}
      <section className="tone-base pb-20 md:pb-30" aria-label={`About ${service.title}`}>
        <Container size="narrow" className="space-y-14">
          <Lead>{service.intro}</Lead>
          {service.sections.map((section, index) => (
            <ProseSection
              key={section.heading}
              id={`section-${index}`}
              heading={section.heading}
              paragraphs={section.paragraphs}
            />
          ))}
        </Container>
      </section>

      <Section tone="alt" aria-labelledby="deliverables-title">
        <SectionHeading id="deliverables-title" size="md" title="What you get" />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {service.deliverables.map((item, index) => (
            <li key={item.title} className="min-w-0">
              <Reveal delay={(index % 3) * 0.06} className="h-full">
                <Card className="h-full">
                  <Check aria-hidden="true" className="size-6 text-link" strokeWidth={2.25} />
                  <h3 className="mt-5 text-[21px] font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-muted">{item.description}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="process-title">
        <SectionHeading id="process-title" size="md" title="How it works" />
        <Steps steps={service.process} className="mt-14" />
      </Section>

      {relatedProjects.length > 0 ? (
        <Section tone="alt" aria-labelledby="related-work-title">
          <SectionHeading
            id="related-work-title"
            size="md"
            title="Related work"
            description={`Case studies that show ${service.title.toLowerCase()} in action.`}
          />
          <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((project, index) => (
              <li key={project.slug} className="min-w-0">
                <Reveal delay={(index % 3) * 0.06} className="h-full">
                  <ProjectCard project={project} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section aria-labelledby="service-faq-title" contained={false}>
        <Container>
          <SectionHeading id="service-faq-title" size="md" title="Frequently asked questions" />
        </Container>
        <Container size="narrow" className="mt-14">
          <Reveal>
            <Accordion name={`faq-${service.slug}`} items={service.faqs} />
          </Reveal>
        </Container>
      </Section>

      <Section tone="alt" aria-labelledby="other-services-title">
        <SectionHeading id="other-services-title" size="md" title="Other services" />
        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {otherServices.map((other) => (
            <li key={other.slug} className="min-w-0">
              <Card className="flex h-full flex-col">
                <Icon name={other.icon} className="size-8 text-link" strokeWidth={1.5} />
                <h3 className="mt-5 text-[21px] font-semibold tracking-tight">{other.title}</h3>
                <p className="mt-2 mb-6 text-[17px] leading-relaxed text-muted">{other.tagline}</p>
                <TextLink href={serviceHref(other.slug)} srContext={`about ${other.title}`} className="mt-auto">
                  Learn more
                </TextLink>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta title={service.cta.title} description={service.cta.description} projectType={service.projectType} />
    </>
  );
}
