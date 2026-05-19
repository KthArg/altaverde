"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { GALLERY_CONFIG } from "@/features/landing/gallery/constants/gallery-config";
import { GALLERY } from "@/features/landing/gallery/constants/styles";
import { useI18n } from "@/locales";

interface GalleryMobileProps {
  current: number;
  onSelect: (i: number) => void;
}

export function GalleryMobile({ current, onSelect }: GalleryMobileProps) {
  const { t } = useI18n();
  const gallery = t.LANDING.GALLERY;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isProgrammatic = useRef(false);
  const scrolledManually = useRef(false);
  const currentRef = useRef(current);

  useEffect(() => {
    currentRef.current = current;
  }, [current]);

  // Scroll to the active card when current changes (auto-advance or dot click)
  useEffect(() => {
    if (scrolledManually.current) {
      scrolledManually.current = false;
      return;
    }
    const wrapper = wrapperRef.current;
    const card = cardRefs.current[current];
    if (!wrapper || !card) return;
    isProgrammatic.current = true;
    const wrapperRect = wrapper.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const targetScroll =
      wrapper.scrollLeft +
      cardRect.left -
      wrapperRect.left -
      (wrapperRect.width - cardRect.width) / 2;
    wrapper.scrollTo({ left: targetScroll, behavior: "smooth" });
    const timeout = setTimeout(() => {
      isProgrammatic.current = false;
    }, 1000);
    return () => clearTimeout(timeout);
  }, [current]);

  // Detect when the user manually scrolls and sync current state
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    let debounce: ReturnType<typeof setTimeout>;
    const syncCurrent = () => {
      if (isProgrammatic.current) return;
      const wrapperRect = wrapper.getBoundingClientRect();
      const wrapperCenter = wrapperRect.left + wrapperRect.width / 2;
      let closestIndex = 0;
      let closestDist = Infinity;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const dist = Math.abs(rect.left + rect.width / 2 - wrapperCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIndex = i;
        }
      });
      if (closestIndex !== currentRef.current) {
        scrolledManually.current = true;
        onSelect(closestIndex);
      }
    };
    const handleScroll = () => {
      clearTimeout(debounce);
      debounce = setTimeout(syncCurrent, 200);
    };
    wrapper.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      wrapper.removeEventListener("scroll", handleScroll);
      clearTimeout(debounce);
    };
  }, [onSelect]);

  return (
    <div ref={wrapperRef} className={GALLERY.MOBILE_WRAPPER}>
      {GALLERY_CONFIG.map((item, i) => {
        const texts = gallery[item.id];
        return (
          <div
            key={item.id}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className={GALLERY.MOBILE_CARD}
          >
            <div className={GALLERY.MOBILE_CARD_INNER}>
              <Image src={item.imageUrl} alt={item.id} fill className="object-cover" sizes="74vw" />
              <div className={GALLERY.CARD_OVERLAY} style={{ background: item.overlay }} />
              <div
                className={GALLERY.MOBILE_GRADIENT}
                style={{
                  background: "linear-gradient(to top, oklch(8% 0.03 143 / 0.88), transparent)",
                }}
              />
              <div className={GALLERY.MOBILE_TEXT_AREA}>
                <div className={GALLERY.MOBILE_ACCENT_LINE} />
                <p className={GALLERY.MOBILE_CARD_TITLE}>{texts.TITLE}</p>
                <p className={GALLERY.MOBILE_CARD_SUBTITLE}>{texts.SUBTITLE}</p>
              </div>
              {i === current && <div className={GALLERY.MOBILE_CARD_DOT} />}
            </div>
          </div>
        );
      })}
    </div>
  );
}
