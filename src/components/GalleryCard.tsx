"use client";

import Image from "next/image";
import type { GalleryItem } from "@/lib/gallery";
import { getCategoryLabel } from "@/lib/gallery";

type GalleryCardProps = {
  item: GalleryItem;
  onOpen: () => void;
  priority?: boolean;
};

export function GalleryCard({ item, onOpen, priority }: GalleryCardProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="focus-ring group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900 text-left shadow-[0_12px_40px_-12px_rgba(0,0,0,0.65)] transition-shadow duration-300 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.75)]"
      aria-label={`View larger: ${item.title}`}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        priority={priority}
        className="object-cover transition duration-500 ease-out group-hover:scale-[1.06]"
        sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
      />
      <span
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10 opacity-90 transition duration-300 group-hover:from-black/95 group-hover:via-black/35"
        aria-hidden
      />
      <span className="pointer-events-none absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/25" aria-hidden />
      <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
        <span className="inline-block rounded-full border border-white/10 bg-black/35 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent-blue/95 backdrop-blur-sm transition duration-300 group-hover:border-accent-blue/35 group-hover:bg-black/50">
          {getCategoryLabel(item.category)}
        </span>
        <span className="mt-2 block translate-y-1 font-display text-sm font-semibold leading-snug text-white/95 opacity-90 transition duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 sm:text-base">
          {item.title}
        </span>
      </span>
    </button>
  );
}
