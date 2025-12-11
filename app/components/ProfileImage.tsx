"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profileFloat } from "./animations";

type Props = { src?: string; alt?: string; size?: number };

export default function ProfileImage({ src = "/profile.png", alt = "Portrait", size = 180 }: Props) {
  const ring = size + 12;
  return (
    <motion.div variants={profileFloat} initial="hidden" animate="show" className="relative flex items-center justify-center" style={{ width: ring, height: ring }}>
      <div className="absolute inset-0 rounded-full bg-[#6a4fff]/25 blur-3xl" />
      <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3.2 }} className="relative overflow-hidden rounded-full border border-white/8 shadow-[0_25px_90px_rgba(106,79,255,0.18)]" style={{ width: size, height: size }}>
        <Image src={src} alt={alt} fill style={{ objectFit: "cover" }} priority sizes={`${size}px`} />
      </motion.div>
    </motion.div>
  );
}
