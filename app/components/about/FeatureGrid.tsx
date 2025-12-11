// app/components/about/FeatureGrid.tsx
"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerTight } from "../animations";

const features = [
  {
    title: "AI Engineering",
    copy:
      "LLMs, embeddings, retrieval-augmented workflows, model prototyping and deployment.",
  },
  {
    title: "Backend Development",
    copy:
      "Scalable APIs, databases, authentication, microservices and reliable infra.",
  },
  {
    title: "Automation & Cloud",
    copy:
      "Automated pipelines, CI/CD, cloud deployments and observability for production.",
  },
];

export default function FeatureGrid() {
  return (
    <motion.div initial="hidden" animate="show" variants={staggerTight}>
      <div className="grid gap-8 md:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={i}
            variants={fadeInUp}
            className="p-6 rounded-2xl bg-black/60 border border-white/6 glass"
          >
            <div className="w-10 h-10 rounded-md bg-gradient-to-br from-[#6a4fff] to-[#8b7bff] flex items-center justify-center text-sm font-semibold shadow-md">
              <span>{`0${i + 1}`}</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-[#bdbdbd]">{f.copy}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
