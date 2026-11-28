import type { Metadata } from "next";
import { site, type SeoFields } from "@/content/site";

const TITLE_RANGE = [50, 60] as const;
const DESCRIPTION_RANGE = [140, 160] as const;

/** Flags SEO copy outside Google-friendly lengths in the build/dev logs. */
function checkLengths(seo: SeoFields, path: string): void {
  if (process.env.NODE_ENV === "test") return;
  const problems: string[] = [];
  if (seo.title.length < TITLE_RANGE[0] || seo.title.length > TITLE_RANGE[1]) {
    problems.push(`title is ${seo.title.length} chars (aim for ${TITLE_RANGE.join("–")})`);
  }
  if (seo.description.length < DESCRIPTION_RANGE[0] || seo.description.length > DESCRIPTION_RANGE[1]) {
    problems.push(`description is ${seo.description.length} chars (aim for ${DESCRIPTION_RANGE.join("–")})`);
  }
  if (problems.length > 0) console.warn(`[seo] ${path}: ${problems.join("; ")}`);
}

interface PageMetadataOptions {
  seo: SeoFields;
  /** Path of the page, e.g. "/services/ai-solutions". Used for the canonical URL. */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  tags?: readonly string[];
  /** The route has its own opengraph-image/twitter-image files. */
  ownImage?: boolean;
}

/**
 * Default social image (app/opengraph-image.tsx). A page-level `openGraph` object
 * replaces the inherited one, so it's set explicitly here — except on routes with
 * their own opengraph-image file (services, case studies, posts): pass `ownImage`.
 */
const defaultImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.person.name} — ${site.person.role}` };

/** Unique title/description, canonical URL and social tags for a page. */
export function pageMetadata({
  seo,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  tags,
  ownImage = false,
}: PageMetadataOptions): Metadata {
  checkLengths(seo, path);
  // Omit the key entirely when the route has its own image file — even `images: undefined` overrides it.
  const imageField = ownImage ? {} : { images: [defaultImage] };
  return {
    title: { absolute: seo.title },
    description: seo.description,
    keywords: seo.keywords ? [...seo.keywords] : undefined,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.person.name,
      locale: "en_US",
      title: seo.title,
      description: seo.description,
      ...imageField,
      ...(type === "article"
        ? { publishedTime, modifiedTime, authors: [site.person.name], tags: tags ? [...tags] : undefined }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      ...imageField,
    },
  };
}
