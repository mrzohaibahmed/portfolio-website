import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { Container } from "@/components/ui/container";
import type { Crumb } from "@/lib/json-ld";

interface PageHeaderProps {
  /** Breadcrumb trail after "Home"; the last item is this page. */
  crumbs: readonly Crumb[];
  eyebrow?: string;
  /** The page's single H1. */
  title: string;
  lead?: string;
  children?: ReactNode;
}

/** Top of every sub-page: breadcrumbs, the page H1 and a one-line lead. */
export function PageHeader({ crumbs, eyebrow, title, lead, children }: PageHeaderProps) {
  return (
    <header className="tone-base pt-10 pb-16 text-center md:pt-14 md:pb-24">
      <Container>
        <Breadcrumbs items={crumbs} />
        {eyebrow ? <p className="mt-12 text-base font-semibold text-muted md:mt-16 md:text-lg">{eyebrow}</p> : null}
        <h1 className={eyebrow ? "mx-auto mt-3 max-w-5xl text-headline text-balance" : "mx-auto mt-12 max-w-5xl text-headline text-balance md:mt-16"}>
          {title}
        </h1>
        {lead ? <p className="mx-auto mt-6 max-w-3xl text-subhead text-balance text-muted">{lead}</p> : null}
        {children ? <div className="mt-10">{children}</div> : null}
      </Container>
    </header>
  );
}
