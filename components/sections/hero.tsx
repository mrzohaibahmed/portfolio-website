import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { whatsappLink } from "@/lib/links";

export function Hero() {
  const { hero } = site;

  return (
    <section id="top" aria-labelledby="hero-title" className="tone-base pt-20 pb-20 text-center md:pt-30 md:pb-30">
      <Container>
        <p className="inline-flex items-center gap-2 text-sm font-medium text-muted md:text-base">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          {hero.eyebrow}
        </p>

        {/* Not animated: the hero headline is the LCP element and should paint immediately. */}
        <h1 id="hero-title" className="mx-auto mt-5 max-w-5xl text-display text-balance">
          {hero.headline} <span className="text-accent">{hero.headlineHighlight}</span>
        </h1>

        <p className="mx-auto mt-6 max-w-4xl text-subhead text-balance text-muted">{hero.subtext}</p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Button href="#contact" size="lg" className="w-full sm:w-auto">
            {hero.primaryCta}
          </Button>
          <Button href={whatsappLink()} external variant="secondary" size="lg" className="w-full sm:w-auto">
            <WhatsAppIcon className="size-5" />
            {hero.secondaryCta}
          </Button>
        </div>

        <Reveal delay={0.1}>
          <dl className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-y-10 md:mt-24 md:grid-cols-4 md:divide-x md:divide-hairline">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-1 px-4">
                <dt className="text-sm text-muted">{stat.label}</dt>
                <dd className="text-4xl font-bold tracking-tight md:text-5xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
