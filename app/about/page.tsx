import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { Reveal } from "@/components/motion/reveal";
import { AboutLinks } from "@/components/sections/about";
import { FinalCta } from "@/components/sections/final-cta";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { ProfilePhoto } from "@/components/ui/profile-photo";
import { ProjectCard } from "@/components/ui/project-card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { TextLink } from "@/components/ui/text-link";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ seo: site.seo.about, path: "/about" });

export default function AboutPage() {
  const { aboutPage, person } = site;

  return (
    <>
      <PageHeader crumbs={[{ name: "About", path: "/about" }]} title={aboutPage.h1} lead={aboutPage.lead} />

      <section className="tone-base pb-20 md:pb-30" aria-label="My story">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
            {/* Text first on mobile so the H1 + story paint first; photo sits left on desktop. */}
            <div className="order-last lg:order-first">
              <ProfilePhoto />
            </div>
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-muted">
                <MapPin aria-hidden="true" className="size-4" strokeWidth={2} />
                Based in {person.location} · Working worldwide
              </p>
              <div className="mt-5 space-y-5 text-[19px] leading-relaxed">
                {aboutPage.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-10">
                <AboutLinks />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section tone="alt" aria-labelledby="principles-title">
        <SectionHeading id="principles-title" size="md" title={aboutPage.principlesTitle} />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aboutPage.principles.map((principle, index) => (
            <li key={principle.title} className="min-w-0">
              <Reveal delay={index * 0.06} className="h-full">
                <Card className="h-full">
                  <Icon name={principle.icon} className="size-8 text-link" strokeWidth={1.5} />
                  <h3 className="mt-6 text-[21px] font-semibold tracking-tight">{principle.title}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-muted">{principle.description}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="skills-title">
        <SectionHeading id="skills-title" size="md" title={aboutPage.skillsTitle} />
        <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
          {aboutPage.skills.map((group) => (
            <Card key={group.group}>
              <h3 className="text-[21px] font-semibold tracking-tight">{group.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="alt" aria-labelledby="about-work-title">
        <SectionHeading id="about-work-title" size="md" title="Selected work" />
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <li key={project.slug} className="min-w-0">
              <ProjectCard project={project} />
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
