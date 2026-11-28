import fs from "node:fs/promises";
import path from "node:path";
import { compileMDX } from "next-mdx-remote/rsc";
import type { ReactElement } from "react";
import { site } from "@/content/site";
import { mdxComponents } from "@/components/blog/mdx-components";

/**
 * Blog posts are MDX files in content/blog. Frontmatter:
 *   title, description (140–160 chars), date ("YYYY-MM-DD"),
 *   optional: updated, tags: [..], draft: true
 * Drafts are hidden in production builds.
 */
const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const WORDS_PER_MINUTE = 220;

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
}

export interface Post {
  meta: PostMeta;
  content: ReactElement;
}

function toDateString(value: unknown, field: string, file: string): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
  throw new Error(`[blog] ${file}: "${field}" must be a date like "2026-01-31"`);
}

function requireString(value: unknown, field: string, file: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`[blog] ${file}: missing "${field}" in frontmatter`);
  }
  return value;
}

function readingMinutes(source: string): number {
  const body = source.replace(/^---[\s\S]*?---/, "");
  const words = body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

async function compilePost(slug: string): Promise<Post> {
  const file = `${slug}.mdx`;
  const source = await fs.readFile(path.join(BLOG_DIR, file), "utf8");
  const { content, frontmatter } = await compileMDX<Record<string, unknown>>({
    source,
    components: mdxComponents,
    options: { parseFrontmatter: true },
  });

  const tags = Array.isArray(frontmatter.tags) ? frontmatter.tags.map(String) : [];
  return {
    content,
    meta: {
      slug,
      title: requireString(frontmatter.title, "title", file),
      description: requireString(frontmatter.description, "description", file),
      date: toDateString(frontmatter.date, "date", file),
      updated: frontmatter.updated ? toDateString(frontmatter.updated, "updated", file) : undefined,
      tags,
      draft: frontmatter.draft === true,
      readingMinutes: readingMinutes(source),
    },
  };
}

function isVisible(meta: PostMeta): boolean {
  return process.env.NODE_ENV !== "production" || !meta.draft;
}

async function listSlugs(): Promise<string[]> {
  try {
    const files = await fs.readdir(BLOG_DIR);
    return files.filter((f) => f.endsWith(".mdx")).map((f) => f.replace(/\.mdx$/, ""));
  } catch {
    return [];
  }
}

/** Published posts, newest first. Empty when the blog feature is switched off. */
export async function getAllPosts(): Promise<PostMeta[]> {
  if (!site.features.blog) return [];
  const posts = await Promise.all((await listSlugs()).map(compilePost));
  return posts
    .map((post) => post.meta)
    .filter(isVisible)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!site.features.blog) return null;
  if (!(await listSlugs()).includes(slug)) return null;
  const post = await compilePost(slug);
  return isVisible(post.meta) ? post : null;
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}
