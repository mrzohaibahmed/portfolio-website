"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { NavLink } from "@/content/site";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

/** Home-page section ids that nav links can point at ("/#faq" → "faq"). */
function sectionIdOf(href: string): string | null {
  return href.startsWith("/#") ? href.slice(2) : null;
}

interface HeaderProps {
  name: string;
  role: string;
  ctaLabel: string;
  links: readonly NavLink[];
}

/** Copy comes in as props so site content isn't bundled into client JS. */
export function Header({ name, role, ctaLabel, links }: HeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const isHome = pathname === "/";

  // On the home page, highlight the nav link for the section in the middle of the viewport.
  useEffect(() => {
    if (!isHome) return;
    const ids = ["top", ...links.map((link) => sectionIdOf(link.href)).filter((id): id is string => id !== null)];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [isHome, links]);

  // Mobile menu: lock scroll, move focus in, close on Escape or when resized to desktop.
  useEffect(() => {
    if (!menuOpen) return;

    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";
    firstMenuLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  function isActive(href: string): boolean {
    const sectionId = sectionIdOf(href);
    if (sectionId) return isHome && activeSection === sectionId;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 h-12 border-b border-hairline/60 backdrop-blur-xl backdrop-saturate-180",
          menuOpen ? "bg-bg" : "bg-nav",
        )}
      >
        <Container className="flex h-full items-center justify-between gap-6">
          <Link href="/" className="flex min-w-0 items-baseline gap-2" onClick={closeMenu}>
            <span className="text-sm font-semibold tracking-tight">{name}</span>
            <span className="hidden truncate text-xs text-muted sm:inline">{role}</span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? (sectionIdOf(link.href) ? "location" : "page") : undefined}
                    className="py-3 text-xs text-fg/80 transition-colors hover:text-fg aria-[current=page]:text-fg aria-[current=location]:text-fg"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <ThemeToggle />
            <Button href="/#contact" size="sm" className="hidden sm:inline-flex">
              {ctaLabel}
            </Button>
            <button
              ref={menuButtonRef}
              type="button"
              className="-mr-1.5 inline-flex size-9 items-center justify-center rounded-full text-fg lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
              ) : (
                <Menu aria-hidden="true" className="size-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </Container>
      </header>

      {/* Rendered outside <header>: backdrop-filter would otherwise trap this fixed panel. */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-x-0 top-12 bottom-0 z-40 overflow-y-auto bg-bg lg:hidden"
      >
        <Container className="pt-6 pb-12">
          <nav aria-label="Mobile">
            <ul>
              {links.map((link, index) => (
                <li key={link.href}>
                  <Link
                    ref={index === 0 ? firstMenuLinkRef : undefined}
                    href={link.href}
                    onClick={closeMenu}
                    className="block py-2.5 text-[28px] font-semibold tracking-tight"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Button href="/#contact" size="lg" className="mt-8 w-full" onClick={closeMenu}>
            {ctaLabel}
          </Button>
        </Container>
      </div>
    </>
  );
}
