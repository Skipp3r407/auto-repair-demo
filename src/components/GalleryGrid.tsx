"use client";

import { useEffect, useMemo, useState } from "react";
import type { GalleryFilterId, GalleryItem } from "@/lib/gallery";
import { galleryFilterTabs } from "@/lib/gallery";
import { GalleryCard } from "@/components/GalleryCard";
import { GalleryLightbox } from "@/components/GalleryLightbox";

export function GalleryGrid({
  items,
  showFilters = true,
}: {
  items: GalleryItem[];
  showFilters?: boolean;
}) {
  const [filter, setFilter] = useState<GalleryFilterId>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((i) => i.category === filter);
  }, [items, filter]);

  useEffect(() => {
    setLightboxIndex(null);
  }, [filter]);

  return (
    <>
      {showFilters ? (
        <div
          className="mb-8 flex flex-wrap gap-2 sm:mb-10"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {galleryFilterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition sm:px-3.5 sm:text-[13px] ${
                  active
                    ? "border-accent-blue/60 bg-accent-blue/15 text-accent-blue"
                    : "border-white/12 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                } `}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-white/[0.06] bg-white/[0.02] py-14 text-center text-sm text-zinc-500">
          No photos in this category yet. Try another filter or view all.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 xl:grid-cols-4 xl:gap-6">
          {filtered.map((item, index) => (
            <GalleryCard
              key={item.id}
              item={item}
              priority={index < 4}
              onOpen={() => setLightboxIndex(index)}
            />
          ))}
        </div>
      )}

      <GalleryLightbox
        items={filtered}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onGoTo={setLightboxIndex}
      />
    </>
  );
}
