"use client";

import { motion } from "framer-motion";
import { PortableText } from "@portabletext/react";
import type { AboutContent } from "@/lib/types";

interface AboutContentProps {
  about: AboutContent;
  /** Used only when Sanity body is empty (fallback mode) */
  fallbackParagraphs: string[];
}

export default function AboutContent({ about, fallbackParagraphs }: AboutContentProps) {
  const hasBody = about.body && about.body.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="grid md:grid-cols-2 gap-16 items-center"
    >
      {/* ── Left: Copy ───────────────────────────────────────────── */}
      <div>
        <p className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
          {about.tagline ?? "About Us"}
        </p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary mb-6">
          {about.heading}
        </h2>

        <div className="space-y-4 text-text-secondary text-lg leading-relaxed">
          {hasBody ? (
            <PortableText
              value={about.body!}
              components={{
                block: {
                  normal: ({ children }) => <p>{children}</p>,
                },
              }}
            />
          ) : (
            fallbackParagraphs.map((text, i) => <p key={i}>{text}</p>)
          )}
        </div>
      </div>

      {/* ── Right: Skills ─────────────────────────────────────────── */}
      <div className="flex flex-col justify-center h-full space-y-8">
        <h3 className="font-heading text-2xl font-semibold text-text-primary">
          Skills &amp; Technologies
        </h3>

        <div className="space-y-6">
          {/* Frontend */}
          {about.frontendSkills && about.frontendSkills.length > 0 && (
            <SkillGroup
              label="Frontend"
              skills={about.frontendSkills}
              baseDelay={0}
            />
          )}
          {/* Backend */}
          {about.backendSkills && about.backendSkills.length > 0 && (
            <SkillGroup
              label="Backend & Database"
              skills={about.backendSkills}
              baseDelay={0.2}
            />
          )}
          {/* Tools */}
          {about.toolSkills && about.toolSkills.length > 0 && (
            <SkillGroup
              label="Design & Tools"
              skills={about.toolSkills}
              baseDelay={0.4}
            />
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ─── SkillGroup helper ────────────────────────────────────────────────────────

function SkillGroup({
  label,
  skills,
  baseDelay,
}: {
  label: string;
  skills: string[];
  baseDelay: number;
}) {
  return (
    <div>
      <h4 className="text-sm font-mono tracking-widest text-text-tertiary mb-4 uppercase">
        {label}
      </h4>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill, i) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: baseDelay + i * 0.05 }}
            className="px-5 py-2.5 rounded-full border border-border-medium bg-bg-primary text-base font-medium text-text-primary shadow-sm hover:border-accent hover:text-accent transition-all"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
