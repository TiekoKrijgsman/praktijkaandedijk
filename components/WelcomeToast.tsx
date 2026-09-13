"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { EASE } from "@/lib/motion";

const SHOW_DELAY_MS = 5000;
const AUTO_DISMISS_MS = 7000;
const STORAGE_KEY = "welcome-toast-seen-at";
const RESHOW_AFTER_DAYS = 7;

interface WelcomeToastProps {
  message: string;
}

export default function WelcomeToast({ message }: WelcomeToastProps) {
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    try {
      const seenAt = Number(localStorage.getItem(STORAGE_KEY));
      if (seenAt && Date.now() - seenAt < RESHOW_AFTER_DAYS * 24 * 60 * 60 * 1000) return;
    } catch {
      // localStorage unavailable (e.g. private mode) — fall through and show
    }
    // Mark as seen only when the toast actually opens, so an early navigation
    // (or StrictMode's dev double-mount) doesn't silently forfeit it
    const showTimer = setTimeout(() => {
      setOpen(true);
      try {
        localStorage.setItem(STORAGE_KEY, String(Date.now()));
      } catch {}
    }, SHOW_DELAY_MS);
    return () => clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (!open || paused) return;
    const hideTimer = setTimeout(() => setOpen(false), AUTO_DISMISS_MS);
    return () => clearTimeout(hideTimer);
  }, [open, paused]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed z-[60] top-16 md:top-20 inset-x-4 flex justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.98 }}
          transition={{ duration: 0.35, ease: EASE }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          role="status"
          className="pointer-events-auto w-full max-w-sm"
        >
          <div className="relative overflow-hidden rounded-2xl border border-green-100 bg-white/90 backdrop-blur-md shadow-lg px-5 py-4 pr-12">
            <p className="text-green-800 text-sm md:text-base leading-snug">
              {message}
            </p>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Melding sluiten"
              className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full text-green-600 transition-colors hover:bg-green-50 hover:text-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Auto-dismiss progress line; pausing (hover) resets the full 5s */}
            {!paused && (
              <motion.span
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: AUTO_DISMISS_MS / 1000, ease: "linear" }}
                className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-green-300"
                aria-hidden
              />
            )}
          </div>
        </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
