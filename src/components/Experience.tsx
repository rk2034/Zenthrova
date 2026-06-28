"use client";

import { motion } from "framer-motion";

const timeline = [
  {
    id: 1,
    role: "Expanding Capabilities",
    company: "Zenthrova",
    period: "2024 - Present",
    description: "Adding comprehensive SEO, performance optimization, and bespoke UI/UX design to our core web development services to offer end-to-end digital solutions.",
  },
  {
    id: 2,
    role: "First Major Client Launch",
    company: "Zenthrova",
    period: "2023",
    description: "Successfully delivered our first full-scale e-commerce platform for a rising retail brand, establishing our reputation for high-performance builds.",
  },
  {
    id: 3,
    role: "Agency Foundation",
    company: "Zenthrova",
    period: "2023",
    description: "Zenthrova was officially formed with a mission to bridge the gap between stunning aesthetic design and robust, scalable web engineering.",
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-bg-secondary border-t border-border-light">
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

          <div className="relative border-l border-border-medium ml-3 md:ml-6 space-y-12 pb-8">
            {timeline.map((item, index) => (
              <motion.div
                key={item.id}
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
                
                <h4 className="text-lg font-medium text-text-secondary mb-3">
                  {item.company}
                </h4>
                <p className="text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
