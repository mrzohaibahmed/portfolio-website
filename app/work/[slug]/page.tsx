import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getProject, projectHref, projects } from "@/content/projects";
import { getService, serviceHref, type Service } from "@/content/services";
import { Reveal } from "@/components/motion/reveal";
import { FinalCta } from "@/components/sections/final-cta";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectCard } from "@/components/ui/project-card";
import { Lead, ProseSection } from "@/components/ui/prose";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { pageMetadata } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? pageMetadata({ seo: project.seo, path: projectHref(project.slug), ownImage: true }) : {};
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const usedServices = project.services.map(getService).filter((s): s is Service => s !== undefined);
  const index = projects.findIndex((p) => p.slug === project.slug);
  const moreProjects = [1, 2].map((offset) => projects[(index + offset) % projects.length]).filter((p) => p !== undefined);

  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Case studies", path: "/work" },
          { name: project.title, path: projectHref(project.slug) },
        ]}
        eyebrow={`Case study · ${project.category}`}
        title={project.title}
        lead={project.outcome}
      >
        {project.github || project.live ? (
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {project.live ? (
              <TextLink href={project.live} external srContext={`— ${project.title}`}>
                Visit the live site
              </TextLink>
            ) : null}
            {project.github ? (
              <TextLink href={project.github} external srContext={`for ${project.title}`}>
                View the code on GitHub
              </TextLink>
            ) : null}
          </div>
        ) : null}
      </PageHeader>

      {project.cover ? (
        <div className="tone-base pb-16 md:pb-24">
          <Container>
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              sizes="(min-width: 1120px) 1080px, calc(100vw - 40px)"
              preload
              className="h-auto w-full rounded-[28px] bg-card"
            />
          </Container>
        </div>
      ) : null}

      <section className="tone-base pb-20 md:pb-30" aria-label={`${project.title} overview`}>
        <Container size="narrow">
          <dl className="grid gap-3 sm:grid-cols-3">
            {project.facts.map((fact) => (
              <div key={fact.label} className="rounded-[20px] bg-card p-5">
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="mt-1 text-[17px] font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-14 space-y-14">
            <Lead>{project.summary}</Lead>
            <ProseSection id="problem" heading="The problem" paragraphs={project.problem} />
            <div>
              <ProseSection id="solution" heading="The solution" paragraphs={project.solution} />
              <Reveal>
                <h3 className="mt-10 text-[21px] font-semibold tracking-tight">Key features</h3>
                <ul className="mt-4 space-y-3">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-[17px]">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-link" strokeWidth={2.5} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <ProseSection id="result" heading="The result" paragraphs={project.result} />
          </div>
        </Container>
      </section>

      <Section tone="alt" aria-labelledby="stack-title">
        <SectionHeading id="stack-title" size="md" title="Tech stack" />
        <ul className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
          {project.stack.map((item) => (
            <li key={item.name} className="min-w-0">
              <Card className="h-full p-6 md:p-8">
                <h3 className="text-[21px] font-semibold tracking-tight">{item.name}</h3>
                <p className="mt-1 text-[17px] text-muted">{item.use}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {usedServices.length > 0 ? (
        <Section aria-labelledby="services-used-title">
          <SectionHeading
            id="services-used-title"
            size="md"
            title="Need something similar?"
            description="These services cover the work behind this project."
          />
          <ul className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
            {usedServices.map((service) => (
              <li key={service.slug} className="min-w-0">
                <Card className="flex h-full flex-col">
                  <Icon name={service.icon} className="size-8 text-link" strokeWidth={1.5} />
                  <h3 className="mt-5 text-[21px] font-semibold tracking-tight">{service.title}</h3>
                  <p className="mt-2 mb-6 text-[17px] leading-relaxed text-muted">{service.tagline}</p>
                  <TextLink href={serviceHref(service.slug)} srContext={`about ${service.title}`} className="mt-auto">
                    Learn more
                  </TextLink>
                </Card>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section tone="alt" aria-labelledby="more-work-title">
        <SectionHeading id="more-work-title" size="md" title="More case studies" />
        <ul className="mt-14 grid gap-4 md:grid-cols-2">
          {moreProjects.map((other) => (
            <li key={other.slug} className="min-w-0">
              <ProjectCard project={other} />
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <TextLink href="/work">Browse all case studies</TextLink>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
