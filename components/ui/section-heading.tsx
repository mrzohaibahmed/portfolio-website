import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Used for the heading id; pass the same value to the section's aria-labelledby. */
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  /** `lg` = huge home-page headline; `md` = sub-section headline on detail pages. */
  size?: "lg" | "md";
  className?: string;
}

export function SectionHeading({ id, eyebrow, title, description, size = "lg", className }: SectionHeadingProps) {
  return (
    <Reveal className={cn("mx-auto max-w-5xl text-center", className)}>
      {eyebrow ? <p className="mb-3 text-base font-semibold text-muted md:text-lg">{eyebrow}</p> : null}
      <h2
        id={id}
        className={cn(
          "text-balance",
          size === "lg" ? "text-headline" : "text-[32px] leading-tight font-bold tracking-tight md:text-5xl",
        )}
      >
        {title}
      </h2>
      {description ? <p className="mx-auto mt-5 max-w-4xl text-subhead text-balance text-muted">{description}</p> : null}
    </Reveal>
  );
}
