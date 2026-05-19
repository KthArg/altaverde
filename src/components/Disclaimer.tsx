"use client";

import { motion } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1] as const;

interface DisclaimerProps {
  onAccept: () => void;
}

export function Disclaimer({ onAccept }: DisclaimerProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[9998] flex items-center justify-center p-5"
      style={{ background: "oklch(8% 0.03 143 / 0.72)", backdropFilter: "blur(10px)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <motion.div
        className="bg-stone-50 rounded-2xl p-8 sm:p-10 max-w-[480px] w-full shadow-2xl text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
      >
        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-stone-300 mb-7">
          <span className="text-[10px] tracking-[0.35em] uppercase text-stone-400 font-sans">
            Aviso
          </span>
        </div>

        <h2
          className="font-serif text-[1.85rem] sm:text-[2.1rem] leading-[1.1] text-stone-900 font-normal mb-5"
        >
          Sitio en desarrollo
        </h2>

        <p className="text-stone-500 text-sm leading-relaxed font-sans mb-8">
          Este es un prototipo de diseño visual. El contenido mostrado — imágenes, precios,
          habitaciones, servicios y datos de contacto — es{" "}
          <strong className="text-stone-800 font-semibold">
            ficticio y no corresponde a ningún hotel real
          </strong>
          . El propósito de este sitio es únicamente mostrar el estilo visual y la experiencia de
          usuario del diseño.
        </p>

        <button
          onClick={onAccept}
          className="w-full py-4 px-8 bg-stone-800 text-stone-50 text-[11px] tracking-[0.25em] uppercase font-sans font-medium rounded-xl transition-colors duration-300 hover:bg-stone-700 cursor-pointer"
        >
          Entendido · Explorar el diseño
        </button>
      </motion.div>
    </motion.div>
  );
}
