/**
 * Utility helpers barrel file.
 * Shared helpers (cn, formatDate, etc.) go here.
 */

/**
 * Simple className merge utility.
 * Concatenates truthy class strings, filtering out falsy values.
 */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
