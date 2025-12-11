// app/components/about/FAQ.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "What is your design and engineering process?",
    a: "I start by understanding the problem, building a prototype, validating with users and then iterating while focusing on engineering quality and maintainability.",
  },
  {
    q: "Do you take freelance projects?",
    a: "Yes — I take selected freelance projects that align with my expertise in AI/ML and backend systems.",
  },
  {
    q: "How long do projects typically take?",
    a: "It depends on scope. Small features: 1-3 weeks, medium projects: 1-3 months, larger platforms: 3+ months.",
  },
];

export default function FAQ() {
  return (
    <div>
      <h2 className="text-4xl font-extrabold mb-6">Find Answers Here</h2>

      <div className="space-y-4">
        {faqs.map((f, i) => (
          <Accordion key={i} q={f.q} a={f.a} />
        ))}
      </div>
    </div>
  );
}

function Accordion({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-white/6 bg-black/60 p-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center"
      >
        <span className="text-lg font-medium">{q}</span>
        <span className="text-sm">{open ? "—" : "+"}</span>
      </button>

      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.28 }}
        className="overflow-hidden mt-3 text-sm text-[#bfbfbf]"
      >
        <div>{a}</div>
      </motion.div>
    </div>
  );
}
