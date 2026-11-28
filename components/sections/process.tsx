import { site } from "@/content/site";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Steps } from "@/components/ui/steps";

export function Process() {
  const { process } = site;

  return (
    <Section id="process" aria-labelledby="process-title">
      <SectionHeading
        id="process-title"
        eyebrow={process.eyebrow}
        title={process.title}
        description={process.description}
      />
      <Steps steps={process.steps} className="mt-14 md:mt-20" />
    </Section>
  );
}
