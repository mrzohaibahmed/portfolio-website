import { getService, services } from "@/content/services";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Service by Zohaib Ahmed, Software Engineer";
export const size = ogSize;
export const contentType = ogContentType;

export default async function ServiceOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  return renderOgImage({
    eyebrow: "Services",
    title: service?.title ?? "Software development services",
    subtitle: service?.tagline,
  });
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}
