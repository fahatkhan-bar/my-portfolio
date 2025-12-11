"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, fadeStagger, cardHover } from "@/app/components/animations";

interface Project {
  title: string;
  tech?: string;
  description: string;
}

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  return (
    <section id="projects" className="py-28 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold mb-12"
        >
          Latest Work
        </motion.h2>

        <motion.div
          variants={fadeStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 25px 80px rgba(106, 79, 255, 0.25)",
                transition: { type: "spring", stiffness: 220, damping: 18 },
              }}
              whileTap={{ scale: 0.99 }}
              className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl shadow-xl p-6"
            >
              <div className="flex flex-col h-full">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                {project.tech && (
                  <p className="text-sm text-[#dadada] mb-4">{project.tech}</p>
                )}
                <p className="text-sm text-white/80 flex-grow">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
