import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { galleryItems } from "@/lib/gallery";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Our Work | Shop Gallery",
  description:
    "See engine diagnostics, brake service, A/C repair, and more at Vocks Auto Repair in Orlando, FL. Real shop quality—photos showcase the care we bring to every vehicle.",
  openGraph: {
    title: "Our Work | Vocks Auto Repair Gallery",
    description:
      "Browse our auto repair gallery: diagnostics, brakes, engine work, and shop photos from Vocks Auto Repair serving Orlando and Conway.",
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Our work"
        description="Take a look at the quality, care, and attention that goes into every repair at Vocks Auto Repair. From diagnostics and brake service to engine work and routine maintenance, we take pride in delivering dependable automotive service for drivers in Orlando and Conway."
      />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <GalleryGrid items={galleryItems} showFilters />
      </div>
    </>
  );
}
