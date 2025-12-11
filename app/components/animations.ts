// app/components/animations.ts
import type { Variants } from "framer-motion";

/* --------------------------------------------
   HERO ANIMATIONS (Elitefolio style)
--------------------------------------------- */

export const sectionReveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] },
  },
};

export const heroHeadingParent: Variants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.03, delayChildren: 0.1 },
  },
};

export const heroHeadingChar: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.33, 1, 0.68, 1] },
  },
};

export const heroSubtitle: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: 0.15, ease: [0.33, 1, 0.68, 1] },
  },
};

export const heroBio: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.25, ease: [0.33, 1, 0.68, 1] },
  },
};

export const heroCtas: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.35, ease: [0.33, 1, 0.68, 1] },
  },
};

export const heroImageFloat: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.35, ease: [0.33, 1, 0.68, 1] },
  },
};

export const heroLogo: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.65, ease: [0.33, 1, 0.68, 1] },
  },
};

export const heroStack: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.33, 1, 0.68, 1],
      staggerChildren: 0.04,
    },
  },
};

export const profileFloat: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.4, ease: [0.33, 1, 0.68, 1] },
  },
};

/* --------------------------------------------
   GENERAL USE ANIMATIONS
--------------------------------------------- */

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export const staggerTight: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.05 },
  },
};

export const fadeItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export const fadeStagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

/* --------------------------------------------
   INTERACTION ANIMATIONS
--------------------------------------------- */

export const cardHover = {
  whileHover: {
    scale: 1.03,
    rotateX: -2,
    rotateY: 2,
    boxShadow: "0 25px 80px rgba(106, 79, 255, 0.25)",
    transition: { type: "spring", stiffness: 220, damping: 18 },
  },
  whileTap: { scale: 0.99 },
};
