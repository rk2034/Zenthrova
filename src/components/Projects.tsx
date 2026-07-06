import { getProjects } from "@/lib/queries";
import { urlFor } from "@/lib/sanityImage";
import type { Project } from "@/lib/types";
import ProjectCard from "./ProjectCard";

// ─── Fallback data shown while Sanity has no content yet ─────────────────────

const FALLBACK_PROJECTS: Project[] = [
  {
    _id: "fallback-1",
    title: "E-Commerce Platform",
    slug: { _type: "slug", current: "ecommerce-platform" },
    description:
      "A high-performance headless e-commerce solution built with Next.js, Shopify, and Tailwind CSS. Features dynamic cart management and seamless checkout.",
    tags: ["Next.js", "TypeScript", "Shopify API"],
    liveUrl: "#",
  },
  {
    _id: "fallback-2",
    title: "Church Website",
    slug: { _type: "slug", current: "church-website" },
    description:
      "A welcoming, accessible digital home for a local church community. Includes sermon audio streaming, event calendars, and donation integrations.",
    tags: ["Next.js", "Tailwind CSS", "Sanity CMS"],
    liveUrl: "#",
  },
  {
    _id: "fallback-3",
    title: "Photography Portfolio",
    slug: { _type: "slug", current: "photography-portfolio" },
    description:
      "A visually stunning portfolio showcasing high-resolution photography. Built with advanced image optimisation, lazy loading, and masonry layouts.",
    tags: ["React", "Framer Motion", "Cloudinary"],
    liveUrl: "#",
  },
];

// ─── Server Component ─────────────────────────────────────────────────────────

export default async function Projects() {
  let projects = await getProjects().catch(() => [] as Project[]);
  if (projects.length === 0) projects = FALLBACK_PROJECTS;

  return (
    <section
      id="projects"
      className="py-24 md:py-32 bg-bg-primary border-t border-border-light"
    >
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
          {projects.map((project, index) => {
            const imageUrl = project.mainImage
              ? urlFor(project.mainImage).width(800).height(450).auto("format").url()
              : null;

            return (
              <ProjectCard
                key={project._id}
                project={project}
                imageUrl={imageUrl}
                index={index}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
