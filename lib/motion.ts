import type { Variants } from "framer-motion";

// Signature ease: calm, decelerating — one curve for the whole site
export const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

export const DUR = { fast: 0.3, base: 0.45, slow: 0.6 } as const;

// One viewport convention: reveal starts 40px into the viewport, so content
// appears almost as soon as it scrolls in, never half-finished at the edge
export const VIEWPORT = { once: true, margin: "0px 0px -40px 0px" } as const;

// Standard entrance used by scroll reveals and stagger children
export const fadeRise: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE } },
};

export const staggerParent = (
  delayChildren = 0.1,
  staggerChildren = 0.08
): Variants => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
});
