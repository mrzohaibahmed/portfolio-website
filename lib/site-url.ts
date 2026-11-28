import { site } from "@/content/site";

/**
 * Canonical site URL, without a trailing slash.
 * Priority: SITE_URL env var → Vercel production domain → `site.url` in content.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.SITE_URL;
  if (explicit) return explicit;

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return `https://${vercelProd}`;

  return site.url;
}

export const siteUrl = resolveSiteUrl().replace(/\/+$/, "");

/** Absolute URL for a site path ("/" → https://example.com). */
export function absoluteUrl(path: string): string {
  return path === "/" ? siteUrl : `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
