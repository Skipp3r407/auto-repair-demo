import Link from "next/link";
import { galleryItems } from "@/lib/gallery";
import { GalleryGrid } from "@/components/GalleryGrid";
import { ScrollReveal } from "@/components/ScrollReveal";

export function GalleryPreview() {
  const preview = galleryItems.slice(0, 6);

  return (
    <section className="border-y border-white/[0.07] bg-[#070708] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Our work
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-zinc-300">
              Take a look at the quality, care, and attention that goes into every repair at Vocks Auto
              Repair.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-500 sm:text-base">
              From diagnostics and brake service to engine work and routine maintenance, we take pride
              in delivering dependable automotive service for drivers in Orlando and Conway.
            </p>
          </div>
          <Link
            href="/gallery"
            className="focus-ring inline-flex shrink-0 items-center justify-center rounded-md border border-white/15 px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-accent-blue/50"
          >
            View full gallery
          </Link>
        </ScrollReveal>
        <div className="mt-10 sm:mt-12">
          <GalleryGrid items={preview} showFilters={false} />
        </div>
      </div>
    </section>
  );
}
