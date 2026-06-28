"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="container-main relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* ── Left Column: Copy ─────────────────────────────────────────── */}
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-sm font-mono tracking-widest uppercase text-accent mb-4">
                Creative Developer & Designer
              </p>
              <h1 className="font-heading text-5xl md:text-7xl font-bold tracking-tight text-text-primary leading-[1.1] mb-6">
                Building digital experiences that matter.
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <p className="text-lg md:text-xl text-text-secondary max-w-xl leading-relaxed mb-10">
                I specialize in crafting premium web applications with a focus on modern aesthetics, 
                fluid animations, and robust engineering. 
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-accent-hover hover:shadow-md active:scale-[0.98]"
                >
                  View My Work
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-border-medium bg-transparent px-8 py-3.5 text-sm font-semibold text-text-primary transition-all duration-200 hover:border-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-[0.98]"
                >
                  Get in Touch
                </a>
              </div>
            </motion.div>
          </div>

          {/* ── Right Column: Photo/Illustration Placeholder ──────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:h-[500px] w-full flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md aspect-square md:aspect-[4/5] lg:aspect-square bg-bg-secondary border-2 border-dashed border-border-medium rounded-3xl overflow-hidden shadow-sm flex flex-col items-center justify-center text-center p-8 group">
              <div className="w-16 h-16 mb-4 rounded-full bg-accent-light/50 text-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
              </div>
              <p className="font-mono text-sm text-text-secondary">
                Photo / Illustration Placeholder
              </p>
              <p className="text-xs text-text-tertiary mt-2">
                Will be replaced in Phase 10 (Content Integration)
              </p>
            </div>
            
            {/* Soft glow behind the image placeholder */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent-light mix-blend-multiply rounded-full blur-[80px] opacity-30 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
