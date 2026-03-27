import Link from "next/link";
import { galleryImages } from "@/lib/gallery";
import { GalleryGrid } from "@/components/GalleryGrid";
import { ScrollReveal } from "@/components/ScrollReveal";

export function GalleryPreview() {
  const preview = galleryImages.slice(0, 6);

  return (
    <section className="border-y border-white/[0.07] bg-[#070708] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Inside the shop
            </h2>
            <p className="mt-3 max-w-xl text-zinc-400">
              Clean bays, careful work, and the kind of organization that keeps your vehicle safe
              from needless comeback repairs.
            </p>
          </div>
          <Link
            href="/gallery"
            className="focus-ring inline-flex items-center justify-center rounded-md border border-white/15 px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-accent-blue/50"
          >
            View gallery
          </Link>
        </ScrollReveal>
        <div className="mt-10">
          <GalleryGrid images={preview} columns={3} />
        </div>
      </div>
    </section>
  );
}
