import type { ComponentPropsWithoutRef } from "react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export type SectionTone = "base" | "alt" | "inverse";

const toneClass: Record<SectionTone, string> = {
  base: "tone-base",
  alt: "tone-alt",
  inverse: "tone-inverse",
};

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  /** base = white, alt = light grey, inverse = black. */
  tone?: SectionTone;
  /** Wrap children in a Container (default true). */
  contained?: boolean;
};

export function Section({ tone = "base", contained = true, className, children, ...rest }: SectionProps) {
  return (
    <section className={cn(toneClass[tone], "py-20 md:py-30", className)} {...rest}>
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}
