"use client";

import { motion } from "framer-motion";

const skills = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", 
  "Framer Motion", "Node.js", "UI/UX Design", "Figma",
  "GraphQL", "PostgreSQL", "Vercel", "Git"
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-bg-secondary border-t border-border-light">
      <div className="container-main">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-16 items-start"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
              About Me
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary mb-6">
              Bridging the gap between design and engineering.
            </h2>
            <div className="space-y-4 text-text-secondary text-lg leading-relaxed">
              <p>
                Hello! I'm a digital creator with a passion for building beautiful, functional, and accessible web experiences. I believe that great software is born at the intersection of empathetic design and solid engineering.
              </p>
              <p>
                Over the years, I've had the privilege of working with startups, agencies, and large enterprises to deliver products that not only look good but perform exceptionally well under the hood.
              </p>
              <p>
                When I'm not writing code or pushing pixels, you can find me exploring new coffee shops, reading about design systems, or contributing to open-source projects.
              </p>
            </div>
          </div>
          
          <div>
            <h3 className="font-heading text-xl font-semibold text-text-primary mb-6">
              Skills & Technologies
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="px-4 py-2 rounded-full border border-border-medium bg-bg-primary text-sm font-medium text-text-primary hover:border-accent hover:text-accent transition-colors"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
