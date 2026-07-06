"use client";

import { motion } from "framer-motion";
import type { Service, ServiceIcon } from "@/lib/types";

// ─── Icon Map ─────────────────────────────────────────────────────────────────

const ICONS: Record<ServiceIcon, React.ReactNode> = {
  code: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  design: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="M2 2l7.586 7.586" />
      <circle cx="11" cy="11" r="2" />
    </svg>
  ),
  ecommerce: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  ),
};

const DEFAULT_ICON = ICONS.code;

// ─── Component ────────────────────────────────────────────────────────────────

export default function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <div className="grid md:grid-cols-3 gap-8">
      {services.map((service, index) => (
        <motion.div
          key={service._id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="bg-bg-secondary p-8 rounded-2xl border border-border-light shadow-sm hover:shadow-md transition-shadow duration-300"
        >
          <div className="w-12 h-12 bg-accent-light/50 text-accent rounded-xl flex items-center justify-center mb-6">
            {(service.iconName && ICONS[service.iconName]) ?? DEFAULT_ICON}
          </div>
          <h3 className="font-heading text-xl font-bold text-text-primary mb-3">
            {service.title}
          </h3>
          <p className="text-text-secondary leading-relaxed">{service.description}</p>
        </motion.div>
      ))}
    </div>
  );
}
