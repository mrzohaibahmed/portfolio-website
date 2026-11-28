import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projectHref, projects } from "@/content/projects";
import { serviceHref, services } from "@/content/services";
import { getAllPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: "monthly",
    priority,
  });

  const posts = await getAllPosts();
  const blogEntries: MetadataRoute.Sitemap = site.features.blog
    ? [
        page("/blog", 0.6),
        ...posts.map((post) => ({
          url: absoluteUrl(`/blog/${post.slug}`),
          lastModified: new Date(post.updated ?? post.date),
          changeFrequency: "yearly" as const,
          priority: 0.5,
        })),
      ]
    : [];

  return [
    page("/", 1),
    page("/services", 0.9),
    ...services.map((service) => page(serviceHref(service.slug), 0.9)),
    page("/work", 0.8),
    ...projects.map((project) => page(projectHref(project.slug), 0.7)),
    page("/about", 0.7),
    ...blogEntries,
  ];
}
