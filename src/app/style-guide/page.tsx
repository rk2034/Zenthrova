/**
 * Style Guide Page
 * ================
 * Renders the full design system: color palette, accent options,
 * type scale, spacing, and button variants.
 *
 * This page is a development aid — remove or gate behind auth before deploy.
 */

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Style Guide — Portfolio",
  description: "Design system reference for the portfolio project.",
};

/* ──────────────────────────────────────────────────────────────────────────── */

/** Reusable swatch component */
function Swatch({
  name,
  cssVar,
  hex,
  className,
}: {
  name: string;
  cssVar: string;
  hex: string;
  className?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className={`h-20 rounded-lg border border-border-light shadow-sm ${className ?? ""}`}
        style={{ backgroundColor: hex }}
        aria-label={`Color swatch: ${name}`}
      />
      <div>
        <p className="text-sm font-medium text-text-primary">{name}</p>
        <p className="font-mono text-xs text-text-tertiary">{cssVar}</p>
        <p className="font-mono text-xs text-text-tertiary">{hex}</p>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────── */

export default function StyleGuidePage() {
  return (
    <main className="container-main py-16 space-y-20">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <header className="space-y-3">
        <p className="text-sm font-mono tracking-widest uppercase text-accent">
          Design System
        </p>
        <h1 className="font-heading text-5xl font-bold tracking-tight text-text-primary">
          Style Guide
        </h1>
        <p className="max-w-2xl text-lg text-text-secondary leading-relaxed">
          A living reference of every design token used across the portfolio.
          Pick an accent color, review the type scale, and verify spacing.
        </p>
      </header>

      {/* ── Color Palette ───────────────────────────────────────────────── */}
      <section aria-labelledby="colors-heading" className="space-y-8">
        <h2
          id="colors-heading"
          className="font-heading text-2xl font-semibold text-text-primary"
        >
          Color Palette
        </h2>

        {/* Backgrounds */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium uppercase tracking-wider text-text-tertiary">
            Backgrounds
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            <Swatch name="Primary BG" cssVar="--bg-primary" hex="#FAFAFA" />
            <Swatch name="Secondary BG" cssVar="--bg-secondary" hex="#FFFFFF" />
            <Swatch name="Tertiary BG" cssVar="--bg-tertiary" hex="#F3F4F6" />
          </div>
        </div>

        {/* Text */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium uppercase tracking-wider text-text-tertiary">
            Text
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            <Swatch name="Primary Text" cssVar="--text-primary" hex="#1A1A1A" />
            <Swatch name="Secondary Text" cssVar="--text-secondary" hex="#4B5563" />
            <Swatch name="Tertiary Text" cssVar="--text-tertiary" hex="#9CA3AF" />
          </div>
        </div>

        {/* Borders */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium uppercase tracking-wider text-text-tertiary">
            Borders
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            <Swatch name="Light Border" cssVar="--border-light" hex="#E5E7EB" />
            <Swatch name="Medium Border" cssVar="--border-medium" hex="#D1D5DB" />
          </div>
        </div>
      </section>

      {/* ── Accent Color Options ────────────────────────────────────────── */}
      <section aria-labelledby="accent-heading" className="space-y-8">
        <div className="space-y-2">
          <h2
            id="accent-heading"
            className="font-heading text-2xl font-semibold text-text-primary"
          >
            Accent Color Options
          </h2>
          <p className="text-text-secondary">
            Pick <strong>one</strong> of the three options below. The chosen
            accent will be used sparingly for CTAs, links, and highlights.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {/* Option A */}
          <AccentCard
            letter="A"
            name="Warm Terracotta"
            base="#C0613A"
            light="#F4DDD2"
            hover="#A8522E"
            description="Earthy and warm. Feels distinctive and confident — avoids the 'tech blue' cliché."
          />
          {/* Option B */}
          <AccentCard
            letter="B"
            name="Deep Teal"
            base="#0D7377"
            light="#D0EFEF"
            hover="#095C5F"
            description="Calm and premium. A sophisticated blue-green with excellent contrast on white."
          />
          {/* Option C */}
          <AccentCard
            letter="C"
            name="Muted Indigo"
            base="#4F46E5"
            light="#E0E7FF"
            hover="#4338CA"
            description="Modern and clean. A soft purple-blue that feels professional and versatile."
          />
        </div>
      </section>

      {/* ── Typography ──────────────────────────────────────────────────── */}
      <section aria-labelledby="type-heading" className="space-y-8">
        <h2
          id="type-heading"
          className="font-heading text-2xl font-semibold text-text-primary"
        >
          Typography
        </h2>

        <div className="space-y-2">
          <h3 className="text-sm font-medium uppercase tracking-wider text-text-tertiary">
            Font Pairing
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <FontCard
              name="Sora"
              role="Headings"
              sample="The quick brown fox"
              className="font-heading"
            />
            <FontCard
              name="Geist Sans"
              role="Body text"
              sample="The quick brown fox jumps over the lazy dog."
              className="font-sans"
            />
            <FontCard
              name="Geist Mono"
              role="Code / Labels"
              sample="const x = 42;"
              className="font-mono"
            />
          </div>
        </div>

        {/* Type scale */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium uppercase tracking-wider text-text-tertiary">
            Type Scale
          </h3>
          <div className="space-y-4 border-l-2 border-border-light pl-6">
            {[
              { label: "6xl — 60px", className: "text-6xl font-heading font-bold" },
              { label: "5xl — 48px", className: "text-5xl font-heading font-bold" },
              { label: "4xl — 36px", className: "text-4xl font-heading font-semibold" },
              { label: "3xl — 30px", className: "text-3xl font-heading font-semibold" },
              { label: "2xl — 24px", className: "text-2xl font-heading font-semibold" },
              { label: "xl — 20px", className: "text-xl font-medium" },
              { label: "lg — 18px", className: "text-lg" },
              { label: "base — 16px", className: "text-base" },
              { label: "sm — 14px", className: "text-sm" },
              { label: "xs — 12px", className: "text-xs" },
            ].map(({ label, className }) => (
              <div key={label} className="flex items-baseline gap-4">
                <span className="w-28 shrink-0 font-mono text-xs text-text-tertiary">
                  {label}
                </span>
                <span className={className}>
                  Design with intention
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Spacing ─────────────────────────────────────────────────────── */}
      <section aria-labelledby="spacing-heading" className="space-y-8">
        <h2
          id="spacing-heading"
          className="font-heading text-2xl font-semibold text-text-primary"
        >
          Spacing Scale
        </h2>
        <p className="text-text-secondary text-sm">
          4 px base grid. Values shown as bars with rem / px labels.
        </p>
        <div className="space-y-3">
          {[
            { name: "1", rem: "0.25rem", px: "4px" },
            { name: "2", rem: "0.5rem", px: "8px" },
            { name: "3", rem: "0.75rem", px: "12px" },
            { name: "4", rem: "1rem", px: "16px" },
            { name: "6", rem: "1.5rem", px: "24px" },
            { name: "8", rem: "2rem", px: "32px" },
            { name: "12", rem: "3rem", px: "48px" },
            { name: "16", rem: "4rem", px: "64px" },
            { name: "20", rem: "5rem", px: "80px" },
            { name: "24", rem: "6rem", px: "96px" },
            { name: "32", rem: "8rem", px: "128px" },
          ].map(({ name, rem, px }) => (
            <div key={name} className="flex items-center gap-4">
              <span className="w-16 shrink-0 font-mono text-xs text-text-tertiary text-right">
                {name}
              </span>
              <div
                className="h-4 rounded-sm bg-accent"
                style={{ width: rem }}
                aria-label={`Spacing ${name}: ${px}`}
              />
              <span className="font-mono text-xs text-text-secondary">
                {rem} / {px}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Buttons ─────────────────────────────────────────────────────── */}
      <section aria-labelledby="buttons-heading" className="space-y-8">
        <h2
          id="buttons-heading"
          className="font-heading text-2xl font-semibold text-text-primary"
        >
          Buttons
        </h2>

        <div className="flex flex-wrap gap-4">
          {/* Primary */}
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-[var(--transition-base)] hover:bg-accent-hover hover:shadow-md focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-[0.98]"
          >
            Primary Button
          </button>

          {/* Secondary / Outline */}
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-accent bg-transparent px-6 py-3 text-sm font-semibold text-accent transition-all duration-[var(--transition-base)] hover:bg-accent-light focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-[0.98]"
          >
            Secondary Button
          </button>

          {/* Ghost */}
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-text-primary transition-all duration-[var(--transition-base)] hover:bg-bg-tertiary focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-[0.98]"
          >
            Ghost Button
          </button>
        </div>

        {/* Disabled */}
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            disabled
            className="inline-flex items-center gap-2 rounded-lg bg-border-light px-6 py-3 text-sm font-semibold text-text-tertiary cursor-not-allowed"
          >
            Disabled
          </button>
        </div>
      </section>

      {/* ── Shadows ─────────────────────────────────────────────────────── */}
      <section aria-labelledby="shadows-heading" className="space-y-8">
        <h2
          id="shadows-heading"
          className="font-heading text-2xl font-semibold text-text-primary"
        >
          Shadows
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { name: "sm", className: "shadow-sm" },
            { name: "md", className: "shadow-md" },
            { name: "lg", className: "shadow-lg" },
            { name: "xl", className: "shadow-xl" },
          ].map(({ name, className }) => (
            <div
              key={name}
              className={`flex items-center justify-center h-24 rounded-xl bg-bg-secondary ${className}`}
            >
              <span className="font-mono text-sm text-text-secondary">{name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Border Radius ───────────────────────────────────────────────── */}
      <section aria-labelledby="radius-heading" className="space-y-8 pb-20">
        <h2
          id="radius-heading"
          className="font-heading text-2xl font-semibold text-text-primary"
        >
          Border Radius
        </h2>
        <div className="flex flex-wrap gap-6">
          {[
            { name: "sm", className: "rounded-sm" },
            { name: "md", className: "rounded-md" },
            { name: "lg", className: "rounded-lg" },
            { name: "xl", className: "rounded-xl" },
            { name: "full", className: "rounded-full" },
          ].map(({ name, className }) => (
            <div
              key={name}
              className={`flex items-center justify-center w-20 h-20 bg-accent text-white text-xs font-mono ${className}`}
            >
              {name}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

/* ──────────────────────────────────────────────────────────────────────────── */
/* Sub-components                                                              */
/* ──────────────────────────────────────────────────────────────────────────── */

/** Card showing one accent color option with base, light, and hover swatches */
function AccentCard({
  letter,
  name,
  base,
  light,
  hover,
  description,
}: {
  letter: string;
  name: string;
  base: string;
  light: string;
  hover: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-border-light bg-bg-secondary p-6 space-y-4 shadow-sm">
      <div className="flex items-center gap-3">
        <span
          className="inline-flex items-center justify-center w-9 h-9 rounded-full text-sm font-bold text-white"
          style={{ backgroundColor: base }}
        >
          {letter}
        </span>
        <h3 className="font-heading text-lg font-semibold">{name}</h3>
      </div>
      <p className="text-sm text-text-secondary leading-relaxed">{description}</p>
      <div className="flex gap-2">
        <div className="flex-1 space-y-1">
          <div
            className="h-12 rounded-md"
            style={{ backgroundColor: base }}
            aria-label={`${name} base: ${base}`}
          />
          <p className="font-mono text-[11px] text-text-tertiary">Base {base}</p>
        </div>
        <div className="flex-1 space-y-1">
          <div
            className="h-12 rounded-md border border-border-light"
            style={{ backgroundColor: light }}
            aria-label={`${name} light: ${light}`}
          />
          <p className="font-mono text-[11px] text-text-tertiary">Light {light}</p>
        </div>
        <div className="flex-1 space-y-1">
          <div
            className="h-12 rounded-md"
            style={{ backgroundColor: hover }}
            aria-label={`${name} hover: ${hover}`}
          />
          <p className="font-mono text-[11px] text-text-tertiary">Hover {hover}</p>
        </div>
      </div>
      {/* Sample button in this accent */}
      <button
        type="button"
        className="w-full rounded-lg py-2.5 text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
        style={{ backgroundColor: base }}
      >
        Choose {name}
      </button>
    </div>
  );
}

/** Card previewing a font */
function FontCard({
  name,
  role,
  sample,
  className,
}: {
  name: string;
  role: string;
  sample: string;
  className: string;
}) {
  return (
    <div className="rounded-xl border border-border-light bg-bg-secondary p-6 space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-text-primary">{name}</p>
        <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-bg-tertiary text-text-secondary">
          {role}
        </span>
      </div>
      <p className={`text-2xl ${className} text-text-primary`}>{sample}</p>
      <p className={`text-base ${className} text-text-secondary`}>
        ABCDEFGHIJKLM abcdefghijklm 0123456789
      </p>
    </div>
  );
}
