import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { QuoteButton } from "@/components/sections/quote-link";
import type { ProjectType } from "@/content/site";
import { whatsappLink } from "@/lib/links";

interface FinalCtaProps {
  title?: string;
  description?: string;
  /** Pre-selects this project type in the contact form. */
  projectType?: ProjectType;
}

/** Black call-to-action band used at the end of every page. */
export function FinalCta({
  title = site.finalCta.title,
  description = site.finalCta.description,
  projectType,
}: FinalCtaProps) {
  return (
    <Section tone="inverse" aria-labelledby="final-cta-title" className="text-center">
      <Reveal>
        <h2 id="final-cta-title" className="mx-auto max-w-4xl text-headline text-balance">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-4xl text-subhead text-balance text-muted">{description}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          {projectType ? (
            <QuoteButton projectType={projectType} className="w-full sm:w-auto">
              {site.hero.primaryCta}
            </QuoteButton>
          ) : (
            <Button href="/#contact" size="lg" className="w-full sm:w-auto">
              {site.hero.primaryCta}
            </Button>
          )}
          <Button href={whatsappLink()} external variant="secondary" size="lg" className="w-full sm:w-auto">
            <WhatsAppIcon className="size-5" />
            {site.hero.secondaryCta}
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
