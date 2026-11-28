import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "article" | "li" | "aside";
};

/** Rounded 28px surface. Its colour adapts to the surrounding Section tone. */
export function Card({ as: Tag = "div", className, ...rest }: CardProps) {
  return <Tag className={cn("rounded-[28px] bg-card p-8 md:p-10", className)} {...rest} />;
}
