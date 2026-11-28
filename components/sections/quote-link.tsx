"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ProjectType } from "@/content/site";
import { buttonClasses } from "@/components/ui/button";
import { textLinkClasses } from "@/components/ui/text-link";
import { requestContactPrefill } from "@/lib/contact-prefill";
import { cn } from "@/lib/utils";

interface QuoteProps {
  projectType: ProjectType;
  children: ReactNode;
  srContext?: string;
  className?: string;
}

/** "Get a quote ›" — opens the contact form with the project type pre-selected (works from any page). */
export function QuoteLink({ projectType, srContext, children, className }: QuoteProps) {
  return (
    <Link href="/#contact" className={cn(textLinkClasses, className)} onClick={() => requestContactPrefill(projectType)}>
      {children}
      {srContext ? <span className="sr-only"> {srContext}</span> : null}
      <ChevronRight aria-hidden="true" className="size-4 translate-y-px" strokeWidth={2.25} />
    </Link>
  );
}

/** Same as QuoteLink, styled as a large primary pill button. */
export function QuoteButton({ projectType, children, className }: QuoteProps) {
  return (
    <Link
      href="/#contact"
      className={buttonClasses("primary", "lg", className)}
      onClick={() => requestContactPrefill(projectType)}
    >
      {children}
    </Link>
  );
}
