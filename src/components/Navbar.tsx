"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

/* ──────────────────────────────────────────────────────────────────────────── */
/* Navigation links — anchor targets for the single-page portfolio            */
/* ──────────────────────────────────────────────────────────────────────────── */
const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

/* ──────────────────────────────────────────────────────────────────────────── */
/* Navbar Component                                                            */
/* ──────────────────────────────────────────────────────────────────────────── */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* Track scroll position to add background blur on scroll */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Close mobile menu on resize past mobile breakpoint */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-lg shadow-sm border-b border-border-light/50"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="container-main flex items-center justify-between h-16 md:h-[72px]"
      >
        {/* ── Logo ──────────────────────────────────────────────────────── */}
        <Link
          href="/"
          className="relative flex items-center gap-2.5 group"
          aria-label="Zenthrova — Home"
        >
          <Image
            src="/logo.png"
            alt="Zenthrova logo"
            width={36}
            height={36}
            className="w-8 h-8 md:w-9 md:h-9 object-contain"
            priority
          />
          <span className="font-heading text-lg font-semibold tracking-wide text-text-primary group-hover:text-accent transition-colors duration-200">
            ZENTHROVA
          </span>
        </Link>

        {/* ── Desktop nav links ─────────────────────────────────────────── */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="relative px-3.5 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-200 rounded-md hover:bg-bg-tertiary/60"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* ── Desktop CTA + Mobile toggle ───────────────────────────────── */}
        <div className="flex items-center gap-3">
          {/* Hamburger — mobile only */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-bg-tertiary/60 transition-colors"
          >
            <HamburgerIcon open={mobileOpen} />
          </button>
        </div>
      </nav>

      {/* ── Mobile menu overlay ─────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden fixed inset-0 top-16 z-40 bg-white/95 backdrop-blur-xl"
          >
            <nav className="container-main flex flex-col pt-8 pb-10 h-full">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map(({ label, href }, i) => (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.2 }}
                  >
                    <a
                      href={href}
                      onClick={closeMobile}
                      className="flex items-center px-4 py-3.5 text-lg font-medium text-text-primary hover:text-accent hover:bg-bg-tertiary/60 rounded-xl transition-colors"
                    >
                      {label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ──────────────────────────────────────────────────────────────────────────── */
/* Icon sub-components                                                         */
/* ──────────────────────────────────────────────────────────────────────────── */

/** Animated hamburger → X icon */
function HamburgerIcon({ open }: { open: boolean }) {
  const line = "absolute left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-text-primary transition-all duration-300";
  return (
    <div className="relative w-5 h-5" aria-hidden="true">
      <span
        className={`${line} ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-[5px]"}`}
      />
      <span
        className={`${line} top-1/2 -translate-y-1/2 ${open ? "opacity-0 scale-0" : "opacity-100"}`}
      />
      <span
        className={`${line} ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-[5px] top-auto"}`}
      />
    </div>
  );
}
