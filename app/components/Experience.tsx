"use client";

import { motion } from "framer-motion";
import { sectionReveal } from "./animations";
import SectionHeading from "./SectionHeading";

type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
};

type Props = {
  items: ExperienceItem[];
};

export default function Experience({ items }: Props) {
  return (
    <motion.section
      id="experience"
      className="space-y-12 py-20"
      variants={sectionReveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
    >
      <SectionHeading
        eyebrow="Experience"
        title="Hands-on impact across AI, backend, and automation"
        description="Shipped ML engines, vector search, secure APIs, and automation that keeps teams moving fast."
      />
      <div className="relative grid gap-8 lg:grid-cols-2">
        <div className="absolute left-1/2 hidden h-full w-px -translate-x-1/2 bg-white/5 lg:block" />
        {items.map((item, idx) => (
          <motion.div
            key={item.role}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: idx * 0.05 }}
            className="relative rounded-2xl border border-white/5 bg-white/[0.02] p-6 ring-1 ring-white/5"
          >
            <div className="absolute -left-3 top-6 h-6 w-6 rounded-full border border-white/10 bg-[#6a4fff]/80 shadow-[0_0_22px_rgba(106,79,255,0.7)] lg:left-1/2 lg:-translate-x-1/2" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-[#b3b3b3]">
                  {item.company}
                </p>
                <h3 className="text-xl font-semibold">{item.role}</h3>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-[#b3b3b3] ring-1 ring-white/10">
                {item.period}
              </span>
            </div>
            <ul className="mt-4 space-y-3 text-sm text-[#d8d8d8]">
              {item.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#6a4fff]" />
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

