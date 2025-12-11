"use client";

import { motion } from "framer-motion";
import { sectionReveal } from "./animations";
import SectionHeading from "./SectionHeading";

type Props = {
  reasons: string[];
};

export default function WhyChoose({ reasons }: Props) {
  return (
    <motion.section
      id="why"
      className="space-y-12 py-20"
      variants={sectionReveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
    >
      <SectionHeading
        eyebrow="Approach"
        title="Why teams choose to work with me"
        description="Engineering you can trust—shipping fast without compromising stability, clarity, or long-term maintainability."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {reasons.map((reason, idx) => (
          <motion.div
            key={reason}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: idx * 0.05 }}
            className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-6"
          >
            <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
              <div className="absolute -bottom-10 right-0 h-32 w-32 rounded-full bg-[#6a4fff]/25 blur-3xl" />
            </div>
            <div className="flex items-center gap-3 text-lg font-semibold">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6a4fff]/20 text-sm text-[#6a4fff] ring-1 ring-[#6a4fff]/40">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{reason}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#b3b3b3]">
              Focused on measurable outcomes, transparent communication, and systems that stay reliable under load.
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

