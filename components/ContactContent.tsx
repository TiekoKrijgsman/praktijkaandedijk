"use client";

import Link from "next/link";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeRise, staggerParent } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import OpeningHours from "@/components/OpeningHours";
import type { OpeningHourRow } from "@/lib/schedule";
import GoogleMap from "@/components/GoogleMap";

const contactOptions = [
  {
    href: "https://wa.me/31619003480",
    icon: MessageCircle,
    label: "WhatsApp",
    external: true,
    primary: true,
  },
  {
    href: "tel:+31619003480",
    icon: Phone,
    label: "06 - 19 00 34 80",
    external: false,
    primary: false,
  },
  {
    href: "mailto:Aandedijkpedicure@gmail.com",
    icon: Mail,
    label: "E-mail",
    external: false,
    primary: false,
  },
];

interface ContactContentProps {
  openingHours: OpeningHourRow[];
  announcement?: string;
}

export default function ContactContent({ openingHours, announcement }: ContactContentProps) {
  return (
    <>
      <main className="max-w-3xl mx-auto relative z-10 px-4 md:px-8 pb-[calc(2.5rem+env(safe-area-inset-bottom))] md:pb-14">
        <motion.div variants={staggerParent(0.1, 0.07)} initial="hidden" animate="show">
          <motion.div variants={fadeRise} className="text-center mt-10 md:mt-14 space-y-3">
            <h1 className="text-green-800 text-2xl md:text-3xl font-semibold">
              Pedicure afspraak maken
            </h1>
            <p className="text-green-600 text-sm md:text-base">
              Kies een van de opties hieronder.
            </p>
          </motion.div>

          {/* Contact buttons — WhatsApp leads, the rest recede */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mt-8">
            {contactOptions.map((option) => (
              <motion.div key={option.label} variants={fadeRise} className="w-full sm:w-auto">
                <Button
                  asChild
                  className={cn(
                    "w-full sm:w-auto min-w-[200px] h-auto px-8 py-3.5 rounded-full text-base transition-all duration-300 active:scale-[0.99]",
                    option.primary
                      ? "bg-green-800 hover:bg-green-700 text-white shadow-md hover:shadow-lg"
                      : "bg-white/70 backdrop-blur-sm border border-green-200 text-green-800 hover:bg-green-50 hover:border-green-300 shadow-sm hover:shadow-md"
                  )}
                >
                  <Link
                    href={option.href}
                    target={option.external ? "_blank" : undefined}
                    rel={option.external ? "noopener noreferrer" : undefined}
                  >
                    <option.icon className="w-4 h-4 mr-2" aria-hidden />
                    {option.label}
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>

          {/* Cancellation policy */}
          <motion.p
            variants={fadeRise}
            className="text-center text-green-600 text-sm mt-6 max-w-md mx-auto leading-relaxed"
          >
            Tot 48 uur voor de afspraak kosteloos annuleren of verzetten.
            <br />
            Anders ben ik genoodzaakt om de kosten door te berekenen.
          </motion.p>
        </motion.div>

        {/* Opening hours - scroll triggered */}
        <div className="mt-14">
          <OpeningHours rows={openingHours} announcement={announcement} />
        </div>

        {/* Google Maps - scroll triggered */}
        <GoogleMap />
      </main>
    </>
  );
}
