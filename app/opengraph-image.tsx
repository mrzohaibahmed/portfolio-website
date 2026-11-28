import { site } from "@/content/site";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = `${site.person.name} — ${site.person.role}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Default social card (home page and any page without its own). */
export default function OpenGraphImage() {
  return renderOgImage({ title: site.hero.headline, highlight: site.hero.headlineHighlight });
}
