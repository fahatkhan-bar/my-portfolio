// app/components/about/ExperienceGrid.tsx
"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "../animations";

const experiences = [
  {
    role: "Senior Backend Engineer",
    company: "Acme Cloud",
    date: "2021 - Present",
    badge: "Remote",
  },
  {
    role: "ML Engineer",
    company: "DataLabs",
    date: "2019 - 2021",
    badge: "Remote",
  },
  {
    role: "Software Engineer",
    company: "Startup Co",
    date: "2017 - 2019",
    badge: "Onsite",
  },
  {
    role: "Intern",
    company: "TechWorks",
    date: "2016 - 2017",
    badge: "Onsite",
  },
];

export default function ExperienceGrid() {
  return (
    <motion.div initial="hidden" animate="show" className="grid gap-6">
      <h2 className="text-4xl font-extrabold mb-6">Work experience</h2>

      <div className="grid gap-4 md:grid-cols-2">
        {experiences.map((e, i) => (
          <motion.div
            key={i}
            variants={fadeInUp}
            className="p-6 rounded-xl border border-white/6 bg-black/70 relative"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold">{e.role}</h3>
                <p className="text-sm text-[#bfbfbf]">{e.company}</p>
              </div>

              <div className="text-sm text-[#bfbfbf]">{e.date}</div>
            </div>

            <div className="mt-4">
              <span className="inline-block rounded-md bg-white/3 px-3 py-1 text-xs">
                {e.badge}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
