import { getProject, projects } from "@/content/projects";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Case study by Zohaib Ahmed, Software Engineer";
export const size = ogSize;
export const contentType = ogContentType;

export default async function CaseStudyOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  return renderOgImage({
    eyebrow: project ? `Case study · ${project.category}` : "Case study",
    title: project?.title ?? "Case study",
    subtitle: project?.outcome,
  });
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}
