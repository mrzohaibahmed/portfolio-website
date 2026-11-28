import type { ProcessStep } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/** Numbered process steps (01, 02 …) in a responsive row. */
export function Steps({ steps, className }: { steps: readonly ProcessStep[]; className?: string }) {
  return (
    <ol className={cn("grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5", className)}>
      {steps.map((step, index) => (
        <li key={step.title}>
          <Reveal delay={index * 0.06} className="h-full border-t border-hairline pt-6">
            <span aria-hidden="true" className="text-4xl font-bold tracking-tight text-accent md:text-5xl">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-xl font-semibold tracking-tight md:text-[21px]">{step.title}</h3>
            <p className="mt-2 text-[17px] leading-relaxed text-muted">{step.description}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
