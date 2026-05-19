"use client";

import { motion } from "framer-motion";
import { GALLERY } from "@/features/landing/gallery/constants/styles";
import { useI18n } from "@/locales";

interface GalleryControlsProps {
  current: number;
  total: number;
  isHovered: boolean;
  autoInterval: number;
  onSelect: (i: number) => void;
}

export function GalleryControls({
  current,
  total,
  isHovered,
  autoInterval,
  onSelect,
}: GalleryControlsProps) {
  const { t } = useI18n();
  const dotLabel = t.LANDING.GALLERY.DOT_LABEL;

  return (
    <div className={GALLERY.CONTROLS_WRAPPER}>
      <div className={GALLERY.CONTROLS}>
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className={i === current ? GALLERY.DOT_ACTIVE : GALLERY.DOT_INACTIVE}
            aria-label={`${dotLabel} ${i + 1}`}
          />
        ))}
      </div>

      <div className={GALLERY.PROGRESS_BG}>
        {!isHovered && (
          <motion.div
            key={current}
            className={GALLERY.PROGRESS_FILL}
            style={{ originX: 0 }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: autoInterval / 1000, ease: "linear" }}
          />
        )}
      </div>
    </div>
  );
}
