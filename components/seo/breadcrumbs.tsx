import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, type Crumb } from "@/lib/json-ld";

/** Visible breadcrumb trail + matching BreadcrumbList structured data. The last crumb is the current page. */
export function Breadcrumbs({ items }: { items: readonly Crumb[] }) {
  const trail: Crumb[] = [{ name: "Home", path: "/" }, ...items];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-sm text-muted">
          {trail.map((crumb, index) => {
            const isCurrent = index === trail.length - 1;
            return (
              <li key={crumb.path} className="inline-flex items-center gap-1.5">
                {isCurrent ? (
                  <span aria-current="page" className="text-fg">
                    {crumb.name}
                  </span>
                ) : (
                  <>
                    <Link href={crumb.path} className="underline-offset-4 hover:text-fg hover:underline">
                      {crumb.name}
                    </Link>
                    <ChevronRight aria-hidden="true" className="size-3.5" strokeWidth={2} />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
