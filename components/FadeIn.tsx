"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FadeInProps {
  children: ReactNode;
  /** Seconds */
  delay?: number;
  className?: string;
}

/**
 * Fades content in with the CSS `enter` animation. The server HTML is never
 * hidden, so the page is readable before (or without) JavaScript. Only content
 * still below the screen once JavaScript runs is held back until it scrolls in.
 */
export default function FadeIn({ children, delay = 0, className }: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const show = () => {
      // Restoring the stylesheet's animation starts it again from the beginning
      el.style.opacity = "";
      el.style.animationName = "";
    };
    el.style.opacity = "0";
    el.style.animationName = "none";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        show();
        observer.disconnect();
      },
      { rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      show();
    };
  }, []);

  return (
    <div ref={ref} className={cn("enter", className)} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
}
