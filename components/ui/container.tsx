import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = ComponentPropsWithoutRef<"div"> & {
  /** `narrow` for text-heavy blocks such as the FAQ. */
  size?: "default" | "narrow";
};

export function Container({ size = "default", className, ...rest }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-6 lg:px-8",
        size === "narrow" ? "max-w-3xl" : "max-w-[1120px]",
        className,
      )}
      {...rest}
    />
  );
}
