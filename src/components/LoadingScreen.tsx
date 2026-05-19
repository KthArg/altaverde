"use client";

import { motion } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1] as const;

export function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: "oklch(8% 0.03 143)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <motion.div
        className="flex flex-col items-center gap-8"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="24" cy="24" r="22" stroke="oklch(67% 0.15 68 / 0.3)" strokeWidth="0.75" />
          <circle cx="24" cy="24" r="14" stroke="oklch(67% 0.15 68 / 0.5)" strokeWidth="0.75" />
          <path
            d="M14 34 Q19 24 24 28 Q29 32 34 22"
            stroke="oklch(64% 0.09 143)"
            strokeWidth="1"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="2.5" fill="oklch(67% 0.15 68 / 0.7)" />
        </svg>

        <div className="flex flex-col items-center gap-2">
          <p
            className="text-xs tracking-[0.4em] uppercase"
            style={{ fontFamily: "var(--font-playfair)", color: "oklch(87% 0.02 75)" }}
          >
            ALTAVERDE
          </p>
          <p className="text-[10px] tracking-[0.25em] uppercase" style={{ color: "oklch(55% 0.04 143)" }}>
            Luxury Collection
          </p>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-0 left-0 h-px"
        style={{ background: "oklch(67% 0.15 68)" }}
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{ duration: 2.4, ease: "easeInOut" }}
      />
    </motion.div>
  );
}
