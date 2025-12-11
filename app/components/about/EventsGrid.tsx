// app/components/about/EventsGrid.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp } from "@/app/components/animations";

const events = [
  {
    title: "Design Tips for Better User Interaction",
    date: "Aug 20, 2024",
    image: "/about-img-1.jpg",
  },
  {
    title: "The Intersection of Design and Technology",
    date: "Jan 14, 2025",
    image: "/about-img-2.jpg",
  },
  {
    title: "Effective Designs for Business Growth",
    date: "Dec 10, 2024",
    image: "/about-img-3.jpg",
  },
];

export default function EventsGrid() {
  return (
    <div>
      <h2 className="text-4xl font-extrabold mb-8">What is Design Event?</h2>

      <div className="grid gap-6 md:grid-cols-3">
        {events.map((ev, i) => (
          <motion.article
            key={i}
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            className="rounded-2xl overflow-hidden border border-white/6 bg-black/60"
          >
            <div className="relative h-48 w-full">
              <Image src={ev.image} alt={ev.title} fill className="object-cover" />
            </div>
            <div className="p-6">
              <time className="text-xs text-[#9f9f9f]">{ev.date}</time>
              <h3 className="mt-3 font-semibold text-lg">{ev.title}</h3>
              <a className="mt-4 inline-block text-sm text-[#bfbfbf]">Learn More →</a>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
