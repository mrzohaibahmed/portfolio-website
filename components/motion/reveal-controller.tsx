"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { animate } from "framer-motion/dom/mini";

const EASE = [0.25, 0.1, 0.25, 1] as const;
const HIDDEN_TRANSFORM = "translateY(24px)";

/**
 * Animates every [data-reveal] element (see <Reveal>) with one shared
 * IntersectionObserver. Content is fully visible in the server HTML, so it never
 * depends on JavaScript and causes no layout shift. The observer's first report
 * says whether an element starts off-screen (no forced layout reads); only those
 * are hidden, then faded up with Framer Motion's tiny WAAPI animate() —
 * transform and opacity only. Does nothing when reduced motion is preferred.
 */
export function RevealController() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"));
    const reported = new WeakSet<Element>();
    const timers: number[] = [];

    const play = (el: HTMLElement) => {
      // Final state goes inline first; the animation then runs from the hidden state.
      el.style.opacity = "";
      el.style.transform = "";
      animate(el, { opacity: [0, 1], transform: [HIDDEN_TRANSFORM, "translateY(0px)"] }, { duration: 0.7, ease: EASE });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;

          if (!reported.has(el)) {
            reported.add(el);
            if (entry.isIntersecting) {
              observer.unobserve(el); // already on screen at load — leave it alone
              el.dataset.revealed = "";
            } else {
              el.style.opacity = "0";
              el.style.transform = HIDDEN_TRANSFORM;
            }
            continue;
          }

          if (!entry.isIntersecting) continue;
          observer.unobserve(el);
          el.dataset.revealed = "";
          const delay = Number(el.dataset.revealDelay ?? 0);
          if (delay > 0) timers.push(window.setTimeout(() => play(el), delay * 1000));
          else play(el);
        }
      },
      { threshold: 0.1 },
    );

    for (const el of elements) observer.observe(el);

    return () => {
      observer.disconnect();
      for (const timer of timers) window.clearTimeout(timer);
      for (const el of elements) {
        if (el.dataset.revealed === undefined) {
          el.style.opacity = "";
          el.style.transform = "";
        }
      }
    };
  }, [pathname]);

  return null;
}
