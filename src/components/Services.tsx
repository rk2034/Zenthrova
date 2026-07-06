import { getServices } from "@/lib/queries";
import type { Service } from "@/lib/types";
import ServiceGrid from "./ServiceGrid";

// ─── Fallback data ────────────────────────────────────────────────────────────

const FALLBACK_SERVICES: Service[] = [
  {
    _id: "fallback-1",
    title: "Web Development",
    description:
      "Custom websites and web applications built with modern frameworks like Next.js and React. Focus on performance, accessibility, and clean code.",
    iconName: "code",
    order: 1,
  },
  {
    _id: "fallback-2",
    title: "UI/UX Design",
    description:
      "User-centered design that balances aesthetics with functionality. Wireframes, high-fidelity prototypes, and comprehensive design systems.",
    iconName: "design",
    order: 2,
  },
  {
    _id: "fallback-3",
    title: "E-Commerce Solutions",
    description:
      "Robust online stores tailored to your business needs. Seamless integrations with Shopify, Stripe, and modern headless commerce platforms.",
    iconName: "ecommerce",
    order: 3,
  },
];

// ─── Server Component ─────────────────────────────────────────────────────────

export default async function Services() {
  let services = await getServices().catch(() => [] as Service[]);
  if (services.length === 0) services = FALLBACK_SERVICES;

  return (
    <section
      id="services"
      className="py-24 md:py-32 bg-bg-primary border-t border-border-light"
    >
      <div className="container-main">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <p className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
            What We Do
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Services &amp; Expertise
          </h2>
          <p className="text-text-secondary text-lg">
            Delivering end-to-end digital solutions, from initial concept and design to
            deployment and ongoing maintenance.
          </p>
        </div>

        <ServiceGrid services={services} />
      </div>
    </section>
  );
}
