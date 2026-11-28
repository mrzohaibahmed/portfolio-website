import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function WhyMe() {
  const { whyMe } = site;

  return (
    <Section id="why-me" tone="alt" aria-labelledby="why-me-title">
      <SectionHeading id="why-me-title" eyebrow={whyMe.eyebrow} title={whyMe.title} description={whyMe.description} />

      <ul className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
        {whyMe.features.map((feature, index) => (
          <li key={feature.title} className="min-w-0">
            <Reveal delay={(index % 3) * 0.06} className="h-full">
              <Card className="h-full">
                <Icon name={feature.icon} className="size-8 text-link" strokeWidth={1.5} />
                <h3 className="mt-6 text-[21px] font-semibold tracking-tight">{feature.title}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-muted">{feature.description}</p>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
