"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  imageUrl: string | null;
  index: number;
}

export default function ProjectCard({ project, imageUrl, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col bg-bg-secondary rounded-2xl border border-border-light overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      {/* Image / placeholder */}
      <div className="relative h-56 w-full bg-bg-tertiary overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={project.mainImage?.alt ?? project.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-accent-light mix-blend-multiply opacity-20" />
            <div className="absolute inset-0 flex items-center justify-center text-text-tertiary font-mono text-sm group-hover:scale-105 transition-transform duration-500">
              Project Image Placeholder
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-heading text-xl font-bold text-text-primary mb-2">
          {project.title}
        </h3>
        {project.description && (
          <p className="text-text-secondary mb-6 flex-grow">{project.description}</p>
        )}

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-mono rounded-full bg-accent-light/60 text-accent border border-accent/20"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border-light">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
            >
              Live Demo →
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-text-secondary hover:text-text-primary transition-colors"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
