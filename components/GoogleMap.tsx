"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { DUR, EASE, VIEWPORT } from "@/lib/motion";

export default function GoogleMap() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DUR.base, ease: EASE, delay: 0.15 }}
      className="text-center mt-10"
    >
      <SectionHeading title="Locatie" icon={MapPin} className="mb-6" />

      <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-green-100 overflow-hidden shadow-soft">
        <iframe
          title="Praktijk aan de Dijk - Slaperdijkweg 106, Haarlem"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2434.5!2d4.640375!3d52.388352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c5ef0a6a3b1b1b%3A0x0!2sSlaperdijkweg+106%2C+2026+BL+Haarlem!5e0!3m2!1snl!2snl!4v1"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-[260px] md:h-[340px] block"
        />
      </div>

      {/* Tappable address: opens the Google Business profile (reviews, photos, route) */}
      <a
        href="https://www.google.com/maps?cid=15838095679361605536"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 min-h-[44px] px-3 mt-1 text-green-700 hover:text-green-900 text-sm transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
      >
        <MapPin className="w-4 h-4 text-green-500 shrink-0" aria-hidden />
        Slaperdijkweg 106, 2026 BL Haarlem
      </a>
    </motion.section>
  );
}
