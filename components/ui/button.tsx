import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type LinkProps = BaseProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof BaseProps> & {
    href: string;
    /** Opens in a new tab with safe rel attributes. */
    external?: boolean;
  };

type NativeButtonProps = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof BaseProps> & {
    href?: undefined;
  };

export type ButtonProps = LinkProps | NativeButtonProps;

const variants: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-accent-hover",
  secondary: "border border-accent text-link hover:bg-accent hover:text-white",
};

const sizes: Record<Size, string> = {
  sm: "h-7 px-3.5 text-xs",
  md: "h-10 px-5 text-[15px]",
  lg: "h-12 px-7 text-[17px]",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string): string {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap",
    "transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

/** True for same-site page links that should use client-side navigation. */
export function isInternalHref(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}

/**
 * Pill-shaped button. Renders a Next.js <Link> for internal pages,
 * an <a> for external links/files, and a <button> when there's no `href`.
 */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, size, className, children, external, href, ...anchorProps } = props;
    const classes = buttonClasses(variant, size, className);

    if (isInternalHref(href) && !external && !anchorProps.download) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...anchorProps}
      >
        {children}
        {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </a>
    );
  }

  const { variant, size, className, children, type = "button", ...buttonProps } = props;
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...buttonProps}>
      {children}
    </button>
  );
}
