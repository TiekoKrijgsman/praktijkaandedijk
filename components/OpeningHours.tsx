"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { openingHours } from "@/data/treatments";
import SectionHeading from "@/components/SectionHeading";
import { DUR, EASE, VIEWPORT } from "@/lib/motion";

const row = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: DUR.fast, ease: EASE } },
};

export default function OpeningHours() {
  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{
        hidden: { opacity: 0, y: 14 },
        show: {
          opacity: 1,
          y: 0,
          // Small mount delay so the section never beats the page H1/buttons
          // when it sits inside the initial viewport on desktop
          transition: { duration: DUR.base, ease: EASE, delay: 0.3, staggerChildren: 0.05, delayChildren: 0.4 },
        },
      }}
      className="text-center"
    >
      <SectionHeading title="Openingstijden" icon={Clock} className="mb-6" />

      <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-green-100 overflow-hidden shadow-soft max-w-sm mx-auto">
        {openingHours.map(({ day, time, isOpen }, idx) => (
          <motion.div
            key={day}
            variants={row}
            className={`flex items-center justify-between px-6 py-3 text-sm ${
              idx < openingHours.length - 1 ? "border-b border-green-50" : ""
            } ${isOpen ? "bg-green-50/50" : ""}`}
          >
            <span className={isOpen ? "text-green-800 font-semibold" : "text-green-600"}>
              {day}
            </span>
            <span className={isOpen ? "text-green-700 font-semibold" : "text-green-600"}>
              {time}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
