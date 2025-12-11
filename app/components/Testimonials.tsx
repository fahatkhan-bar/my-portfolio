"use client";

import { motion } from "framer-motion";
import { sectionReveal } from "./animations";
import SectionHeading from "./SectionHeading";

type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

type Props = {
  testimonials: Testimonial[];
};

export default function Testimonials({ testimonials }: Props) {
  return (
    <motion.section
      id="testimonials"
      className="space-y-12 py-20"
      variants={sectionReveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
    >
      <SectionHeading
        eyebrow="Testimonials"
        title="People appreciate predictable delivery"
        description="Professional, realistic feedback from partners and teams I’ve supported."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((item, idx) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: idx * 0.05 }}
            className="relative flex h-full flex-col gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.5)]"
          >
            <div className="absolute right-6 top-6 text-4xl text-[#6a4fff]/70">“</div>
            <p className="text-sm leading-relaxed text-[#d8d8d8]">{item.quote}</p>
            <div className="mt-auto pt-4 text-sm text-white">
              <p className="font-semibold">{item.name}</p>
              <p className="text-[#b3b3b3]">{item.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

