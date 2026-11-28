import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import type { ProblemSolutionItem } from "@/content/site";

function List({ items, iconClass }: { items: readonly ProblemSolutionItem[]; iconClass: string }) {
  return (
    <ul className="mt-8 space-y-5">
      {items.map((item) => (
        <li key={item.text} className="flex gap-4 text-[17px] leading-snug">
          <Icon name={item.icon} className={cn("mt-0.5 size-5 shrink-0", iconClass)} />
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProblemSolution() {
  const content = site.problemSolution;

  return (
    <Section id="solutions" tone="alt" aria-labelledby="solutions-title">
      <SectionHeading
        id="solutions-title"
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />

      <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2">
        <Reveal>
          <Card className="h-full md:p-12">
            <h3 className="text-2xl font-bold tracking-tight md:text-[28px]">{content.problemsTitle}</h3>
            <List items={content.problems} iconClass="text-muted" />
          </Card>
        </Reveal>
        <Reveal delay={0.08}>
          <Card className="tile-dark h-full md:p-12">
            <h3 className="text-2xl font-bold tracking-tight md:text-[28px]">{content.solutionsTitle}</h3>
            <List items={content.solutions} iconClass="text-link" />
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
