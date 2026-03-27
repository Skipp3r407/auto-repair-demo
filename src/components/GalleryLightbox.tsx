"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { GalleryItem } from "@/lib/gallery";
import { getCategoryLabel } from "@/lib/gallery";

type GalleryLightboxProps = {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onGoTo: (index: number) => void;
};

export function GalleryLightbox({ items, activeIndex, onClose, onGoTo }: GalleryLightboxProps) {
  const idx =
    activeIndex !== null && activeIndex >= 0 && activeIndex < items.length ? activeIndex : null;
  const open = idx !== null && items.length > 0;
  const current = idx !== null ? items[idx] : null;
  const touchStartX = useRef<number | null>(null);

  const goPrev = useCallback(() => {
    if (idx === null || items.length < 2) return;
    onGoTo((idx + items.length - 1) % items.length);
  }, [idx, items.length, onGoTo]);

  const goNext = useCallback(() => {
    if (idx === null || items.length < 2) return;
    onGoTo((idx + 1) % items.length);
  }, [idx, items.length, onGoTo]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, goPrev, goNext]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 48) return;
    if (dx > 0) goPrev();
    else goNext();
  };

  return (
    <AnimatePresence>
      {open && current ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <motion.figure
            layout
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[min(92vh,900px)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0a0a0d] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="focus-ring absolute right-2 top-2 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-xl leading-none text-white transition hover:bg-black/80 sm:right-3 sm:top-3"
              onClick={onClose}
              aria-label="Close gallery"
            >
              ×
            </button>

            {items.length > 1 ? (
              <>
                <button
                  type="button"
                  className="focus-ring absolute left-2 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80 sm:left-3 sm:flex"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous image"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
                    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 6l-6 6 6 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="focus-ring absolute right-2 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80 sm:right-3 sm:flex"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next image"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
                    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </>
            ) : null}

            <div className="relative min-h-[200px] w-full flex-1 bg-black">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="relative h-[min(62vh,520px)] w-full sm:h-[min(65vh,560px)]"
                >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    className="object-contain"
                    sizes="100vw"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <figcaption className="border-t border-white/[0.08] px-4 py-3 sm:px-5 sm:py-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-blue/90">
                {getCategoryLabel(current.category)}
              </p>
              <p className="font-display mt-1 text-base font-semibold text-white sm:text-lg">{current.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{current.alt}</p>
            </figcaption>

            {items.length > 1 ? (
              <div className="grid grid-cols-2 border-t border-white/[0.08] sm:hidden">
                <button
                  type="button"
                  className="focus-ring py-3.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/[0.04] hover:text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                >
                  Previous
                </button>
                <button
                  type="button"
                  className="focus-ring border-l border-white/[0.08] py-3.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/[0.04] hover:text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                >
                  Next
                </button>
              </div>
            ) : null}
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
