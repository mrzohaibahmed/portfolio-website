import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds. Use small steps (0.05–0.1) to stagger items in a grid. */
  delay?: number;
}

/**
 * Marks content for a subtle fade-up when it scrolls into view.
 * This is a plain server-rendered <div> — no client JS per instance. A single
 * <RevealController /> in the layout animates every [data-reveal] element.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <div data-reveal="" data-reveal-delay={delay > 0 ? delay : undefined} className={className}>
      {children}
    </div>
  );
}
