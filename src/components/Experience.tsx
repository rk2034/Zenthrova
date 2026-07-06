import { getMilestones } from "@/lib/queries";
import type { Milestone } from "@/lib/types";
import MilestoneList from "./MilestoneList";

// ─── Fallback data ────────────────────────────────────────────────────────────

const FALLBACK_MILESTONES: Milestone[] = [
  {
    _id: "fallback-1",
    role: "Expanding Capabilities",
    company: "Zenthrova",
    period: "2024 - Present",
    description:
      "Adding comprehensive SEO, performance optimisation, and bespoke UI/UX design to our core web development services to offer end-to-end digital solutions.",
    order: 1,
  },
  {
    _id: "fallback-2",
    role: "First Major Client Launch",
    company: "Zenthrova",
    period: "2023",
    description:
      "Successfully delivered our first full-scale e-commerce platform for a rising retail brand, establishing our reputation for high-performance builds.",
    order: 2,
  },
  {
    _id: "fallback-3",
    role: "Agency Foundation",
    company: "Zenthrova",
    period: "2023",
    description:
      "Zenthrova was officially formed with a mission to bridge the gap between stunning aesthetic design and robust, scalable web engineering.",
    order: 3,
  },
];

// ─── Server Component ─────────────────────────────────────────────────────────

export default async function Experience() {
  let milestones = await getMilestones().catch(() => [] as Milestone[]);
  if (milestones.length === 0) milestones = FALLBACK_MILESTONES;

  return (
    <section
      id="experience"
      className="py-24 md:py-32 bg-bg-secondary border-t border-border-light"
    >
      <div className="container-main">
        <div className="max-w-3xl mx-auto">
          <div className="mb-16 text-center">
            <p className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
              Our Journey
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary">
              Agency Milestones
            </h2>
          </div>

          <MilestoneList milestones={milestones} />
        </div>
      </div>
    </section>
  );
}
