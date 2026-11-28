"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate } from "framer-motion/dom/mini";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds. Use small steps (0.05–0.1) to stagger items in a grid. */
  delay?: number;
}

const EASE = [0.25, 0.1, 0.25, 1] as const;

/**
 * Subtle fade-up when the element scrolls into view (once).
 *
 * Content is fully visible in the server HTML, so it never depends on
 * JavaScript and causes no layout shift. After hydration, only elements that
 * are still below the fold are hidden and then revealed with Framer Motion's
 * tiny WAAPI animate() — transform and opacity only. Skipped entirely when
 * the visitor prefers reduced motion.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen

    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    let timer: number | undefined;

    const play = () => {
      // Final state goes inline first; the animation then runs from the hidden state.
      el.style.opacity = "";
      el.style.transform = "";
      animate(el, { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0px)"] }, { duration: 0.7, ease: EASE });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        if (delay > 0) timer = window.setTimeout(play, delay * 1000);
        else play();
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timer !== undefined) window.clearTimeout(timer);
      el.style.opacity = "";
      el.style.transform = "";
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
