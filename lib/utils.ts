/** Join class names, skipping falsy values. Safe to import from client components. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
