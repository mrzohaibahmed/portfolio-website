import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { Accordion } from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function Faq() {
  const { faq } = site;

  return (
    <Section id="faq" tone="alt" aria-labelledby="faq-title" contained={false}>
      <Container>
        <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} description={faq.description} />
      </Container>
      <Container size="narrow" className="mt-14 md:mt-20">
        <Reveal>
          <Accordion name="faq" items={faq.items} />
        </Reveal>
      </Container>
    </Section>
  );
}
