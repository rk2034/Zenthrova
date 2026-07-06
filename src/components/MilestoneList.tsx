"use client";

import { motion } from "framer-motion";
import type { Milestone } from "@/lib/types";

export default function MilestoneList({ milestones }: { milestones: Milestone[] }) {
  return (
    <div className="relative border-l border-border-medium ml-3 md:ml-6 space-y-12 pb-8">
      {milestones.map((item, index) => (
        <motion.div
          key={item._id}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="relative pl-8 md:pl-10"
        >
          {/* Timeline node */}
          <div className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-bg-secondary" />

          <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2 gap-2">
            <h3 className="font-heading text-xl font-bold text-text-primary">
              {item.role}
            </h3>
            <span className="text-sm font-mono text-accent-hover bg-accent-light/50 px-2.5 py-1 rounded-md self-start md:self-auto">
              {item.period}
            </span>
          </div>

          {item.company && (
            <h4 className="text-lg font-medium text-text-secondary mb-3">
              {item.company}
            </h4>
          )}
          {item.description && (
            <p className="text-text-secondary leading-relaxed">{item.description}</p>
          )}
        </motion.div>
      ))}
    </div>
  );
}
