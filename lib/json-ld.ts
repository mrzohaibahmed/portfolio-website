import { site, type FaqItem } from "@/content/site";
import { services, serviceHref, type Service } from "@/content/services";
import { whatsappNumber } from "@/lib/links";
import { absoluteUrl, siteUrl } from "@/lib/site-url";

/** schema.org data is plain JSON; this keeps it loosely typed but serialisable. */
type JsonLd = Record<string, unknown>;

const personId = `${siteUrl}/#person`;
const businessId = `${siteUrl}/#business`;
const websiteId = `${siteUrl}/#website`;

/** Site-wide entities, rendered on every page: Person + ProfessionalService + WebSite. */
export function siteJsonLd(): JsonLd {
  const { person, contactDetails, socials, seo, techStack } = site;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: person.name,
        jobTitle: person.role,
        description: person.positioning,
        url: siteUrl,
        image: absoluteUrl(site.about.photo.src),
        email: `mailto:${contactDetails.email}`,
        sameAs: [socials.github, socials.linkedin],
        address: { "@type": "PostalAddress", addressLocality: person.city, addressCountry: person.countryCode },
        knowsAbout: [...techStack.items],
        worksFor: { "@id": businessId },
      },
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: `${person.name} — ${person.role}`,
        description: seo.home.description,
        url: siteUrl,
        image: absoluteUrl("/opengraph-image"),
        email: contactDetails.email,
        telephone: `+${whatsappNumber}`,
        address: { "@type": "PostalAddress", addressLocality: person.city, addressCountry: person.countryCode },
        areaServed: { "@type": "Place", name: "Worldwide" },
        founder: { "@id": personId },
        sameAs: [socials.github, socials.linkedin],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Software development services",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.seo.description,
              url: absoluteUrl(serviceHref(service.slug)),
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: person.name,
        description: seo.home.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
    ],
  };
}

export function faqJsonLd(items: readonly FaqItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(crumbs: readonly Crumb[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function serviceJsonLd(service: Service): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.seo.description,
    url: absoluteUrl(serviceHref(service.slug)),
    provider: { "@id": businessId },
    areaServed: { "@type": "Place", name: "Worldwide" },
  };
}

interface ArticleInput {
  title: string;
  description: string;
  path: string;
  date: string;
  updated?: string;
  tags: readonly string[];
}

export function articleJsonLd(article: ArticleInput): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    url: absoluteUrl(article.path),
    mainEntityOfPage: absoluteUrl(article.path),
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    keywords: article.tags.join(", "),
    inLanguage: "en",
    image: absoluteUrl(`${article.path}/opengraph-image`),
    author: { "@id": personId, "@type": "Person", name: site.person.name, url: siteUrl },
    publisher: { "@id": personId },
  };
}

/** Serialise for a <script type="application/ld+json">, escaping "<" so content can't close the tag. */
export function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
