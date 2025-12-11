// app/components/about/AboutHero.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, fadeIn, slideUp } from "@/app/components/animations";

export default function AboutHero() {
  return (
    <header className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* LEFT TEXT */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeInUp}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
              Empowering Brands into the Future Through Design & Engineering
            </h1>

            <p className="text-[#cfcfcf] max-w-xl leading-relaxed">
              I’m Fahat Bar Khan, an AI/ML engineer and backend developer focused
              on building intelligent software that actually delivers impact.
              I blend engineering rigor with human-centered design to create
              systems that are scalable, maintainable, and delightful to use.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                className="rounded-full bg-white/8 px-5 py-3 text-sm font-semibold ring-1 ring-white/6 hover:bg-white/10 transition"
                href="#contact"
              >
                Get in touch
              </a>

              <a
                className="rounded-full bg-[#6a4fff] px-5 py-3 text-sm font-semibold hover:opacity-95 transition"
                href="/Fahat-Bar-Khan-Resume.pdf"
                download
              >
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeIn}
            className="relative flex justify-center md:justify-end"
          >
            <div className="w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden border border-white/6 shadow-[0_30px_120px_rgba(106,79,255,0.16)]">
              <Image
                src="/profile.jpg"
                alt="Fahat Bar Khan"
                width={600}
                height={600}
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Rings */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-40 top-16 h-96 w-96 rounded-full bg-[#6a4fff]/10 blur-[120px]" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-white/6 blur-[160px]" />
      </div>
    </header>
  );
}
