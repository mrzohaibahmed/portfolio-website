"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

/**
 * Scrolling technology strip. Pauses on hover or via the button (WCAG 2.2.2);
 * reduced-motion users get a static, wrapped list instead.
 * Copy comes in as props so site content isn't bundled into client JS.
 */
export function TechTicker({ title, items }: { title: string; items: readonly string[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-labelledby="tech-title" className="tone-base border-y border-hairline py-10 md:py-14">
      <Container className="flex items-center justify-center gap-3">
        <h2 id="tech-title" className="text-sm font-medium text-muted">
          {title}
        </h2>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label={paused ? "Play technology ticker" : "Pause technology ticker"}
          className="inline-flex size-7 items-center justify-center rounded-full border border-hairline text-muted transition-colors hover:text-fg motion-reduce:hidden"
        >
          {paused ? (
            <Play aria-hidden="true" className="size-3" strokeWidth={2.5} />
          ) : (
            <Pause aria-hidden="true" className="size-3" strokeWidth={2.5} />
          )}
        </button>
      </Container>

      <div className="group mt-6 overflow-hidden md:mt-8">
        <div
          className={cn(
            "flex w-max animate-marquee group-hover:[animation-play-state:paused]",
            "motion-reduce:w-auto motion-reduce:animate-none",
            paused && "[animation-play-state:paused]",
          )}
        >
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className={cn(
                "flex shrink-0 items-center gap-12 pr-12 md:gap-16 md:pr-16",
                copy === 1
                  ? "motion-reduce:hidden"
                  : "motion-reduce:mx-auto motion-reduce:max-w-[1120px] motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-10 motion-reduce:gap-y-4 motion-reduce:px-5 motion-reduce:pr-5",
              )}
            >
              {items.map((tech) => (
                <li key={tech} className="text-xl font-semibold tracking-tight whitespace-nowrap text-fg/70 md:text-2xl">
                  {tech}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
