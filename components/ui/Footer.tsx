"use client";

import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import FadeIn from "@/components/FadeIn";

const linkClass =
  "flex items-center gap-2 py-1.5 min-h-[40px] text-green-700 hover:text-green-900 transition-colors group rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2";

export default function Footer() {
  return (
    <FadeIn>
      <footer className="border-t border-green-100 mt-12 pt-8 pb-6">
        <div className="max-w-3xl mx-auto px-4">
          {/* Brand wordmark — bookends the page with the H1 script */}
          <p className="text-center font-custom text-3xl text-green-700/80 mb-6">
            Praktijk aan de Dijk
          </p>

          {/* Contact info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-8 text-sm">
            <Link href="tel:+31619003480" className={linkClass}>
              <Phone className="w-4 h-4 text-green-500 group-hover:text-green-700 transition-colors" aria-hidden />
              06 - 19 00 34 80
            </Link>

            <Link href="mailto:Aandedijkpedicure@gmail.com" className={linkClass}>
              <Mail className="w-4 h-4 text-green-500 group-hover:text-green-700 transition-colors" aria-hidden />
              aandedijkpedicure@gmail.com
            </Link>

            <Link
              href="https://www.google.com/maps?cid=15838095679361605536"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              <MapPin className="w-4 h-4 text-green-500 group-hover:text-green-700 transition-colors shrink-0" aria-hidden />
              Slaperdijkweg 106, Haarlem
            </Link>
          </div>

          {/* Divider */}
          <div className="my-5 h-px bg-gradient-to-r from-transparent via-green-200 to-transparent" />

          {/* Legal info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-xs text-green-600 tracking-wide">
            <span>© {new Date().getFullYear()} Praktijk aan de Dijk</span>
            <span className="hidden sm:inline text-green-200">·</span>
            <span>KVK 91923948</span>
            <span className="hidden sm:inline text-green-200">·</span>
            <span>BTW NL004925458B48</span>
          </div>
        </div>
      </footer>
    </FadeIn>
  );
}
