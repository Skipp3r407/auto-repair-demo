import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { galleryImages } from "@/lib/gallery";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Shop Gallery",
  description:
    "Photos of shop work and facility—Vocks Auto Repair, Orlando. Placeholder images until your real project photos are added.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Care shows in the details"
        description="Placeholder photography for engine work, shop interior, and repairs—swap in real photos of Vocks Auto Repair when available."
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <GalleryGrid images={galleryImages} columns={3} />
      </div>
    </>
  );
}
