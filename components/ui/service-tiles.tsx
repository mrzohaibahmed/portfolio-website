import { Check } from "lucide-react";
import { site } from "@/content/site";
import { services, serviceHref } from "@/content/services";
import { Reveal } from "@/components/motion/reveal";
import { QuoteLink } from "@/components/sections/quote-link";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/utils";

/**
 * Black / light-grey alternation: a checkerboard in the 2×2 grid,
 * and a simple alternation when tiles stack on mobile.
 */
function tileTone(index: number): string {
  const darkOnMobile = index % 2 === 0;
  const darkOnDesktop = (Math.floor(index / 2) + (index % 2)) % 2 === 0;
  const base = darkOnMobile ? "tile-dark" : "tile-light";
  if (darkOnMobile === darkOnDesktop) return base;
  return cn(base, darkOnDesktop ? "md:tile-dark" : "md:tile-light");
}

interface ServiceTilesProps {
  /** h3 under a section heading (home), h2 directly under the page H1 (/services). */
  headingLevel?: "h2" | "h3";
  className?: string;
}

/** Large alternating service tiles + "Not sure what you need?" tile. */
export function ServiceTiles({ headingLevel: Heading = "h3", className }: ServiceTilesProps) {
  const copy = site.servicesSection;

  return (
    <ul className={cn("grid gap-3 md:grid-cols-2", className)}>
      {services.map((service, index) => (
        <li key={service.slug} className="min-w-0">
          <Reveal delay={(index % 2) * 0.08} className="h-full">
            <article
              className={cn(
                "flex h-full min-h-[480px] flex-col items-center justify-center rounded-[28px] px-6 py-16 text-center sm:px-10 md:min-h-[580px] md:py-20",
                tileTone(index),
              )}
            >
              <Icon name={service.icon} className="size-11 text-link md:size-12" strokeWidth={1.5} />
              <Heading className="mt-6 text-title text-balance">{service.title}</Heading>
              <p className="mx-auto mt-3 max-w-md text-lg text-balance text-muted md:text-xl">{service.tagline}</p>
              <ul className="mt-8 space-y-2.5 text-[15px] md:text-[17px]">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-center justify-center gap-2">
                    <Check aria-hidden="true" className="size-4 shrink-0 text-link" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                <TextLink href={serviceHref(service.slug)} srContext={`about ${service.title}`}>
                  {copy.learnMoreLabel}
                </TextLink>
                <QuoteLink projectType={service.projectType} srContext={`for ${service.title}`}>
                  {copy.quoteLabel}
                </QuoteLink>
              </div>
            </article>
          </Reveal>
        </li>
      ))}

      <li className="md:col-span-2">
        <Reveal>
          <div className="flex flex-col items-center rounded-[28px] border border-hairline px-6 py-14 text-center sm:px-10 md:py-16">
            <Icon name={copy.fallback.icon} className="size-10 text-link" strokeWidth={1.5} />
            <Heading className="mt-5 text-title">{copy.fallback.title}</Heading>
            <p className="mx-auto mt-3 max-w-xl text-lg text-balance text-muted md:text-xl">{copy.fallback.description}</p>
            <Button href="/#contact" size="lg" className="mt-8">
              {copy.fallback.cta}
            </Button>
          </div>
        </Reveal>
      </li>
    </ul>
  );
}
