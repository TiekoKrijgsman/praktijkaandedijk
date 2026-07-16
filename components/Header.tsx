"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";

const navItems = [
  { href: "/", label: "Tarieven" },
  { href: "/contact", label: "Maak afspraak" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="w-full bg-white/80 backdrop-blur-md border-b border-green-100 sticky top-0 z-50"
    >
      <nav className="relative max-w-4xl mx-auto flex justify-center items-center px-4 py-2 md:py-3 gap-2">
        {/* Flower mark, links to home */}
        <Link
          href="/"
          aria-label="Praktijk aan de Dijk — home"
          className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
        >
          <Image
            src="/images/flower.png"
            alt=""
            width={28}
            height={47}
            className="w-6 md:w-7 h-auto opacity-70 transition-opacity duration-300 hover:opacity-100"
            aria-hidden
          />
        </Link>

        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative inline-flex items-center min-h-[44px] px-5 rounded-full text-sm md:text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2",
                isActive
                  ? "bg-green-800 text-white shadow-md"
                  : "text-green-700 hover:bg-green-50 hover:text-green-800"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </motion.header>
  );
}
