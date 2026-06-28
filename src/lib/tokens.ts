/**
 * Design Tokens — centralised constants for use in components.
 * These mirror the CSS custom properties defined in globals.css.
 * Keeping them here lets TypeScript catch typos and enables IDE autocomplete.
 */

export const colors = {
  bg: {
    primary: "#FAFAFA",
    secondary: "#FFFFFF",
    tertiary: "#F3F4F6",
  },
  text: {
    primary: "#1A1A1A",
    secondary: "#4B5563",
    tertiary: "#9CA3AF",
  },
  border: {
    light: "#E5E7EB",
    medium: "#D1D5DB",
  },
  accent: {
    a: { base: "#C0613A", light: "#F4DDD2", hover: "#A8522E", label: "Warm Terracotta" },
    b: { base: "#0D7377", light: "#D0EFEF", hover: "#095C5F", label: "Deep Teal" },
    c: { base: "#4F46E5", light: "#E0E7FF", hover: "#4338CA", label: "Muted Indigo" },
  },
} as const;

export const fonts = {
  heading: "var(--font-sora), ui-sans-serif, system-ui, sans-serif",
  body: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
  mono: "var(--font-geist-mono), ui-monospace, monospace",
} as const;

export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
} as const;
