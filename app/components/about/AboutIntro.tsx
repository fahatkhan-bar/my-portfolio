// app/components/about/AboutIntro.tsx
"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/app/components/animations";

export default function AboutIntro() {
  return (
    <motion.div initial="hidden" animate="show" variants={fadeInUp}>
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-[#bfbfbf]">
          I build intelligent systems — APIs, automation platforms, and
          production-ready ML services — that help businesses reduce manual
          effort and unlock insights. I approach problems by first understanding
          the user, then designing robust scalable architectures that stand the
          test of time.
        </p>
      </div>
    </motion.div>
  );
}
