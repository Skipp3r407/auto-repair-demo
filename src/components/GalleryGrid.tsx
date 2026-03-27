"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { GalleryImage } from "@/lib/gallery";

export function GalleryGrid({
  images,
  columns = 3,
}: {
  images: GalleryImage[];
  columns?: 2 | 3 | 4;
}) {
  const [active, setActive] = useState<GalleryImage | null>(null);

  const colClass =
    columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : columns === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <div className={`grid gap-4 ${colClass}`}>
        {images.map((img) => (
          <button
            key={img.id}
            type="button"
            className="focus-ring group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/[0.07] bg-zinc-900 text-left"
            onClick={() => setActive(img)}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
              sizes="(max-width:768px) 100vw, 33vw"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition group-hover:opacity-100" />
            <span className="absolute bottom-3 left-3 right-3 text-xs font-medium text-white/90 sm:text-sm">
              {img.alt}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.figure
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0f] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="focus-ring absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white"
                onClick={() => setActive(null)}
                aria-label="Close"
              >
                ×
              </button>
              <div className="relative aspect-video w-full">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  className="object-contain bg-black"
                  sizes="100vw"
                />
              </div>
              <figcaption className="border-t border-white/10 px-4 py-3 text-sm text-zinc-300">
                {active.alt}
              </figcaption>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
