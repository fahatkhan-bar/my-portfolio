"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center text-center pt-2 pb-20 bg-black px-6"
    >
      {/* Main Content: Image and Bio Side by Side */}
      <div className="flex flex-row items-center justify-center mb-10">
        {/* Left Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-shrink-0 mr-8"
        >
          <img
            src="/profile.jpg"
            alt="Fahat Bar Khan"
            width={260}
            height={260}
            className="shadow-2xl object-cover"
          />
        </motion.div>

        {/* Right Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl text-white font-bold leading-relaxed text-sm text-left space-y-4 flex-1"
        >
          <p>
            I'm Fahat Bar Khan, an AI/ML engineer and backend developer passionate about crafting intelligent systems that elevate your business.
          </p>
          <p>
            I help businesses capture efficiency through scalable APIs, automation systems, and data-driven architecture designed to reduce manual effort and unlock insights.
          </p>
          <p>
            I don't just write code — I build systems that think, learn, and grow with your business.
          </p>
        </motion.div>
      </div>

      {/* Scroll Down */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="flex flex-col items-center gap-2 text-white font-bold text-xs"
      >
        <span className="font-semibold">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-lg"
        >
          ↓
        </motion.div>
      </motion.div>
    </section>
  );
}
