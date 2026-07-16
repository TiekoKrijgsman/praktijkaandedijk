"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Treatment } from "@/data/treatments";
import { Sparkles } from "lucide-react";
import { DUR, EASE, VIEWPORT } from "@/lib/motion";

interface TreatmentCardProps {
  treatment: Treatment;
  index: number;
}

export default function TreatmentCard({ treatment, index }: TreatmentCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DUR.base, ease: EASE, delay: (index % 2) * 0.1 }}
      className="group relative h-full"
    >
      <div className="relative h-full flex flex-col bg-white/60 backdrop-blur-sm border border-green-100 rounded-2xl overflow-hidden shadow-soft hover:shadow-soft-lg hover:bg-white/80 hover:-translate-y-0.5 transition-[background-color,box-shadow,transform] duration-300 ease-out">
        {/* Treatment image */}
        {treatment.image && (
          <div className="relative w-full h-40 md:h-44 overflow-hidden">
            <Image
              src={treatment.image}
              alt={`${treatment.title} bij Praktijk aan de Dijk`}
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              sizes="(min-width: 768px) 408px, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/20 to-transparent" />
          </div>
        )}

        <div className="p-6 flex flex-col flex-1">
          {/* Title bar */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px bg-gradient-to-r from-transparent via-green-400/50 to-transparent flex-1 min-w-4" />
            <h3 className="text-green-800 font-semibold text-lg md:text-xl text-center">
              <span className="inline-flex items-center gap-2">
                {treatment.title === "Spa Behandeling" && (
                  <Sparkles className="w-4 h-4 text-green-400 shrink-0" aria-hidden />
                )}
                {treatment.title}
              </span>
              {treatment.time && (
                <span className="block text-green-600 text-sm font-normal mt-0.5">
                  {treatment.time}
                </span>
              )}
            </h3>
            <div className="h-px bg-gradient-to-r from-transparent via-green-400/50 to-transparent flex-1 min-w-4" />
          </div>

          {/* Details list */}
          {treatment.details && (
            <ul className="text-green-600 space-y-1.5 text-sm text-center">
              {treatment.details.map((detail, idx) => (
                <li key={idx} className="flex items-start justify-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-green-400 shrink-0 mt-[7px]" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Description (same style as details) */}
          {treatment.description && (
            <p className="text-green-600 text-sm text-center">
              {treatment.description}
            </p>
          )}

          {/* Note */}
          {treatment.note && (
            <p className="text-green-600 text-sm text-center italic">
              {treatment.note}
            </p>
          )}

          {/* Price */}
          {treatment.currentPrice && (
            <div className="mt-auto pt-4 text-center">
              <div className="mx-auto mb-3 h-px w-16 bg-gradient-to-r from-transparent via-green-200 to-transparent" />
              <p className="text-green-800 font-semibold text-xl tracking-wide">
                {treatment.currentPrice}
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
