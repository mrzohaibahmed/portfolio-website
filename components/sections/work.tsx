import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { Reveal } from "@/components/motion/reveal";
import { Card } from "@/components/ui/card";
import { ProjectCard } from "@/components/ui/project-card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";

/** How many projects the home page shows; with the "see every project" card this fills two rows of three. */
const HOME_PROJECT_COUNT = 5;

/** Home-page "Selected work": the first projects in content/projects.ts, linking to their case studies. */
export function Work() {
  const section = site.workSection;

  return (
    <Section id="work" tone="alt" aria-labelledby="work-title">
      <SectionHeading id="work-title" eyebrow={section.eyebrow} title={section.title} description={section.description} />

      <ul className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, HOME_PROJECT_COUNT).map((project, index) => (
          <li key={project.slug} className="min-w-0">
            <Reveal delay={(index % 3) * 0.06} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          </li>
        ))}

        <li className="min-w-0">
          <Reveal delay={0.12} className="h-full">
            <Card className="tile-dark flex h-full min-h-[280px] flex-col items-center justify-center text-center">
              <h3 className="text-[28px] leading-tight font-bold tracking-tight">{section.more.title}</h3>
              <p className="mt-2 text-[17px] text-muted">{section.more.description}</p>
              <TextLink href="/work" className="mt-6">
                {section.more.label}
              </TextLink>
            </Card>
          </Reveal>
        </li>
      </ul>
    </Section>
  );
}
