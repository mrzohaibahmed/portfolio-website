import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { isInternalHref } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type TextLinkProps = Omit<ComponentPropsWithoutRef<"a">, "children"> & {
  href: string;
  children: ReactNode;
  /** Extra context for screen readers and search engines, e.g. "about Business Websites". */
  srContext?: string;
  external?: boolean;
};

export const textLinkClasses =
  "inline-flex items-center gap-0.5 text-[17px] text-link underline-offset-4 hover:underline";

/** Apple-style "Learn more ›" link. */
export function TextLink({ children, srContext, external, className, href, ...rest }: TextLinkProps) {
  const content = (
    <>
      {children}
      {srContext ? <span className="sr-only"> {srContext}</span> : null}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      <ChevronRight aria-hidden="true" className="size-4 translate-y-px" strokeWidth={2.25} />
    </>
  );

  if (isInternalHref(href) && !external) {
    return (
      <Link href={href} className={cn(textLinkClasses, className)} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={cn(textLinkClasses, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {content}
    </a>
  );
}
