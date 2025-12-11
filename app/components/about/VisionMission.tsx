// app/components/about/VisionMission.tsx
"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "../animations";

export default function VisionMission() {
  return (
    <motion.div className="grid gap-8 md:grid-cols-2" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 }}}}>
      <motion.div variants={fadeInUp} className="p-8 rounded-2xl glass card-border">
        <h3 className="text-2xl font-semibold mb-4">My Vision</h3>
        <p className="text-[#cfcfcf]">
          To create intelligent, reliable systems that amplify human capabilities
          — delivering measurable outcomes and delightful experiences.
        </p>
      </motion.div>

      <motion.div variants={fadeInUp} className="p-8 rounded-2xl glass card-border">
        <h3 className="text-2xl font-semibold mb-4">My Mission</h3>
        <p className="text-[#cfcfcf]">
          Build scalable, maintainable software and ML pipelines that help
          products become smarter, faster and more efficient while focusing on
          simplicity and performance.
        </p>
      </motion.div>
    </motion.div>
  );
}
