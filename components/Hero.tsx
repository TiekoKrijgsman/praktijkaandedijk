"use client";

import { motion } from "framer-motion";
import { DUR, EASE } from "@/lib/motion";

const cascade = {
  hidden: {},
  show: { transition: { delayChildren: 0.1, staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE } },
};

export default function Hero() {
  return (
    <section className="relative text-center pt-10 pb-6 md:pt-16 md:pb-10 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-green-100/40 rounded-full blur-3xl" />
      </div>

      <motion.div variants={cascade} initial="hidden" animate="show" className="relative z-10">
        <motion.h1
          variants={item}
          className="text-green-800 text-5xl md:text-7xl font-custom drop-shadow-sm leading-tight"
        >
          Praktijk aan de Dijk
        </motion.h1>

        <motion.div variants={item}>
          <p className="text-green-600 text-xs md:text-sm font-medium tracking-[0.25em] uppercase mt-4">
            Pedicure praktijk in Haarlem Noord
          </p>
          <p className="text-green-600 text-xs mt-2 tracking-widest">
            (niet medisch)
          </p>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          variants={{
            hidden: { opacity: 0, scaleX: 0 },
            show: { opacity: 1, scaleX: 1, transition: { duration: DUR.slow, ease: EASE } },
          }}
          className="mt-6 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-green-400 to-transparent"
        />
      </motion.div>
    </section>
  );
}
