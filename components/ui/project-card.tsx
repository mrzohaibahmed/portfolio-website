import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/content/site";
import { projectHref, type Project } from "@/content/projects";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { TextLink, textLinkClasses } from "@/components/ui/text-link";

interface ProjectCardProps {
  project: Project;
  /** Heading level inside the surrounding section. */
  headingLevel?: "h2" | "h3";
}

/** Project summary card linking to its case study (and GitHub when available). */
export function ProjectCard({ project, headingLevel: Heading = "h3" }: ProjectCardProps) {
  const href = projectHref(project.slug);

  return (
    <Card as="article" className="flex h-full flex-col">
      <p className="text-sm font-semibold text-muted">{project.category}</p>
      <Heading className="mt-2 text-[28px] leading-tight font-bold tracking-tight">
        <Link href={href} className="hover:text-link">
          {project.title}
        </Link>
      </Heading>
      <p className="mt-4 text-[17px] leading-relaxed">{project.outcome}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
        {project.tags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-8">
        <Link href={href} className={textLinkClasses}>
          {site.workSection.caseStudyLabel}
          <span className="sr-only">: {project.title}</span>
          <ChevronRight aria-hidden="true" className="size-4 translate-y-px" strokeWidth={2.25} />
        </Link>
        {project.github ? (
          <TextLink href={project.github} external srContext={`for ${project.title}`}>
            {site.workSection.githubLabel}
          </TextLink>
        ) : null}
      </div>
    </Card>
  );
}
