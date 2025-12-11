"use client";

import { motion } from "framer-motion";
import { fadeUp, fadeStagger } from "./animations";

export default function Services() {
  const services = [
    {
      title: "AI/ML Engineering",
      description: "I build intelligent systems using LLMs, embeddings, RAG pipelines, and custom ML models.",
      position: "left",
    },
    {
      title: "Backend Development",
      description: "Scalable APIs, authentication systems, databases, and performance-optimized backend architectures.",
      position: "right",
    },
    {
      title: "Automation & Cloud",
      description: "Cloud automation, server orchestration, CI/CD workflows, and infrastructure-driven performance improvements.",
      position: "left",
    },
  ];

  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-28">
      {/* Label */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.8 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex items-center gap-2 mb-12"
      >
        <motion.span
          animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-2 h-2 rounded-full bg-[#6a4fff]"
        ></motion.span>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="uppercase tracking-widest text-sm text-gray-400"
        >
          Capabilities
        </motion.p>
      </motion.div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold text-white leading-tight mb-20 hidden"
      >
        Services built for intelligent, scalable products
      </motion.h2>

      {/* Services in Alternating Layout */}
      <div className="space-y-16">
        {services.map((service, idx) => (
          <div key={idx}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              {service.position === "left" ? (
                <>
                  {/* Title Left - Slide from Right */}
                  <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    <h3 className="text-5xl md:text-6xl font-bold text-white">
                      {service.title}
                    </h3>
                  </motion.div>

                  {/* Description Right - Slide from Left */}
                  <motion.p
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="text-gray-400 text-sm leading-relaxed bold text-white font-bold"
                  >
                    {service.description}
                  </motion.p>
                </>
              ) : (
                <>
                  {/* Description Left - Slide from Right */}
                  <motion.p
                    initial={{ opacity: 0, x: 100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-gray-400 text-sm leading-relaxed bold text-white font-bold"
                  >
                    {service.description}
                  </motion.p>

                  {/* Title Right - Slide from Left */}
                  <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                  >
                    <h3 className="text-5xl md:text-6xl font-bold text-white">
                      {service.title}
                    </h3>
                  </motion.div>
                </>
              )}
            </motion.div>
            
            {/* Grey Separator Line */}
            {idx < services.length - 1 && (
              <div className="h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent mt-16" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

