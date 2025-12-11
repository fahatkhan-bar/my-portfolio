import clsx from "clsx";
import { motion } from "framer-motion";
import { sectionReveal } from "./animations";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: Props) {
  return (
    <motion.div
      variants={sectionReveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className={clsx("space-y-4", {
        "text-center mx-auto max-w-2xl": align === "center",
        "text-left": align === "left",
      })}
    >
      <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.3em] text-[#b3b3b3]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#6a4fff]" />
        {eyebrow}
      </span>
      <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
      {description ? (
        <p className="leading-relaxed text-[#b3b3b3]">{description}</p>
      ) : null}
    </motion.div>
  );
}

