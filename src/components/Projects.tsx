"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A high-performance headless e-commerce solution built with Next.js, Shopify, and Tailwind CSS. Features dynamic cart management and seamless checkout.",
    tags: ["Next.js", "TypeScript", "Shopify API"],
    liveUrl: "#",
    githubUrl: "#",
    image: "/placeholder-project.jpg"
  },
  {
    id: 2,
    title: "SaaS Dashboard",
    description: "Comprehensive analytics dashboard for B2B SaaS. Includes real-time data visualization, dark mode support, and complex state management.",
    tags: ["React", "Recharts", "Zustand"],
    liveUrl: "#",
    githubUrl: "#",
    image: "/placeholder-project.jpg"
  },
  {
    id: 3,
    title: "Creative Agency Website",
    description: "Award-winning portfolio site featuring complex WebGL interactions, smooth page transitions, and a custom headless CMS integration.",
    tags: ["Three.js", "Framer Motion", "Sanity"],
    liveUrl: "#",
    githubUrl: "#",
    image: "/placeholder-project.jpg"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-bg-primary border-t border-border-light">
      <div className="container-main">
        <div className="mb-16">
          <p className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
            Selected Work
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary">
            Featured Projects
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col bg-bg-secondary rounded-2xl border border-border-light overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="relative h-56 w-full bg-bg-tertiary overflow-hidden">
                {/* Fallback color block if image is missing */}
                <div className="absolute inset-0 bg-accent-light mix-blend-multiply opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center text-text-tertiary font-mono text-sm group-hover:scale-105 transition-transform duration-500">
                  Project Image Placeholder
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-heading text-xl font-bold text-text-primary mb-2">
                  {project.title}
                </h3>
                <p className="text-text-secondary mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 text-xs font-mono rounded bg-bg-tertiary text-text-secondary">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border-light">
                  <a href={project.liveUrl} className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors">
                    Live Demo →
                  </a>
                  <a href={project.githubUrl} className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
                    Source Code
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
