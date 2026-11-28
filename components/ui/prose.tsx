import { Reveal } from "@/components/motion/reveal";

interface ProseSectionProps {
  id: string;
  heading: string;
  paragraphs: readonly string[];
}

/** A long-form copy block: H2 + readable paragraphs. */
export function ProseSection({ id, heading, paragraphs }: ProseSectionProps) {
  return (
    <Reveal>
      <section aria-labelledby={id}>
        <h2 id={id} className="text-[28px] leading-tight font-bold tracking-tight text-balance md:text-4xl">
          {heading}
        </h2>
        <div className="mt-5 space-y-5 text-[19px] leading-relaxed">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
    </Reveal>
  );
}

/** Lead paragraph that opens a long-form page. */
export function Lead({ children }: { children: string }) {
  return <p className="text-[21px] leading-relaxed font-medium md:text-2xl md:leading-relaxed">{children}</p>;
}
