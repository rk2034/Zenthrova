import { getAbout } from "@/lib/queries";
import type { AboutContent } from "@/lib/types";
import AboutContent_ from "./AboutContent";

// ─── Fallback ─────────────────────────────────────────────────────────────────

const FALLBACK_ABOUT: AboutContent = {
  _id: "fallback",
  tagline: "About Us",
  heading: "Bridging the gap between design and engineering.",
  body: undefined,
  frontendSkills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  backendSkills: ["Node.js", "GraphQL", "PostgreSQL"],
  toolSkills: ["UI/UX Design", "Figma", "Vercel", "Git"],
};

const FALLBACK_PARAGRAPHS = [
  "Hello! We are a digital agency with a passion for building beautiful, functional, and accessible web experiences. We believe that great software is born at the intersection of empathetic design and solid engineering.",
  "Over the years, we've had the privilege of working with startups, agencies, and large enterprises to deliver products that not only look good but perform exceptionally well under the hood.",
  "When we're not writing code or pushing pixels, you can find our team exploring new technologies, reading about design systems, or contributing to open-source projects.",
];

// ─── Server Component ─────────────────────────────────────────────────────────

export default async function About() {
  const about = (await getAbout().catch(() => null)) ?? FALLBACK_ABOUT;

  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-bg-secondary border-t border-border-light"
    >
      <div className="container-main">
        <AboutContent_
          about={about}
          fallbackParagraphs={about._id === "fallback" ? FALLBACK_PARAGRAPHS : []}
        />
      </div>
    </section>
  );
}
