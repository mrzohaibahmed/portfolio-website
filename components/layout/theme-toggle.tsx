"use client";

import { Moon, Sun } from "lucide-react";
import { THEME_STORAGE_KEY, themeColors, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  function toggleTheme() {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode) — the choice just won't persist.
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[next]);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-full text-fg/80 transition-colors hover:text-fg",
        className,
      )}
    >
      <Moon aria-hidden="true" className="size-4 dark:hidden" strokeWidth={2} />
      <Sun aria-hidden="true" className="hidden size-4 dark:block" strokeWidth={2} />
    </button>
  );
}
