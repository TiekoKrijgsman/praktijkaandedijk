"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import type { OpeningHourRow } from "@/lib/schedule";
import SectionHeading from "@/components/SectionHeading";
import { DUR, EASE, VIEWPORT } from "@/lib/motion";

const row = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: DUR.fast, ease: EASE } },
};

interface OpeningHoursProps {
  /** Resolved on the server from data/schedule.ts, so server and client agree */
  rows: OpeningHourRow[];
  /** One sentence about the next change, e.g. an extra day from next month */
  announcement?: string;
}

export default function OpeningHours({ rows, announcement }: OpeningHoursProps) {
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
        {rows.map(({ day, time, isOpen, teaser }, idx) => (
          <motion.div
            key={day}
            variants={row}
            className={`flex items-center justify-between px-6 py-3 text-sm ${
              idx < rows.length - 1 ? "border-b border-green-50" : ""
            } ${isOpen ? "bg-green-50/50" : ""}`}
          >
            <span className={isOpen ? "text-green-800 font-semibold" : "text-green-600"}>
              {day}
            </span>
            <span
              className={`text-right ${isOpen ? "text-green-700 font-semibold" : "text-green-600"}`}
            >
              {time}
              {/* Closed today, but opening soon: "Vanaf 1 januari geopend" */}
              {teaser && (
                <span className="block text-xs italic text-green-500">{teaser}</span>
              )}
            </span>
          </motion.div>
        ))}
      </div>

      {announcement && (
        <motion.p
          variants={row}
          className="text-green-700 text-sm italic mt-4 max-w-sm mx-auto"
        >
          {announcement}
        </motion.p>
      )}
    </motion.section>
  );
}
