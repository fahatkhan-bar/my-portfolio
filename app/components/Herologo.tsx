"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { heroLogo } from "./animations";

type Props = {
  src?: string;
  alt?: string;
  size?: number;
};

export default function HeroLogo({
  src = "/logo.png",
  alt = "Fahat Bar Khan Logo",
  size = 150, // Perfect logo size for hero section
}: Props) {
  const boxSize = size + 50; // gives breathing space around glow

  return (
    <motion.div
      variants={heroLogo}
      initial="hidden"
      animate="show"
      className="relative mx-auto flex items-center justify-center"
      style={{ width: boxSize, height: boxSize }}
    >
      {/* Outer glow */}
      <motion.div
        className="absolute inset-0 rounded-full bg-[#6a4fff]/30 blur-3xl"
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.03, 1] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      />

      {/* Inner soft rim light */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-b from-white/20 via-white/10 to-transparent blur-xl" />

      {/* Floating Logo Container */}
      <motion.div
        className="relative overflow-hidden rounded-full 
                   border border-white/10 
                   bg-black/40 backdrop-blur-xl
                   shadow-[0_25px_90px_rgba(106,79,255,0.55)]"
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        style={{ width: size, height: size }}
      >
        {/* Logo Image */}
        <Image
          src={src}
          alt={alt}
          fill
          sizes={`${size}px`}
          className="object-contain p-2 drop-shadow-[0_0_8px_rgba(255,255,255,0.35)]"
          priority
        />
      </motion.div>
    </motion.div>
  );
}
