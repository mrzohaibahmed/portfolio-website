import type { Metadata } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { Reveal } from "@/components/motion/reveal";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectCard } from "@/components/ui/project-card";
import { Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ seo: site.seo.work, path: "/work" });

export default function WorkPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Case studies", path: "/work" }]} title={site.workPage.h1} lead={site.workPage.lead} />

      <Section tone="alt" aria-label="All case studies">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <li key={project.slug} className="min-w-0">
              <Reveal delay={(index % 3) * 0.06} className="h-full">
                <ProjectCard project={project} headingLevel="h2" />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta />
    </>
  );
}
