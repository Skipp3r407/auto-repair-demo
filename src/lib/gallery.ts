/**
 * Gallery — each `src` is paired with `title` / `alt` to match what the photo actually shows.
 * Swap `src` to `/images/gallery/*.jpg` when you add real shop photos.
 */

export type GalleryCategory =
  | "diagnostics"
  | "brakes"
  | "engine"
  | "ac"
  | "battery"
  | "electrical"
  | "suspension"
  | "shop";

export type GalleryItem = {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "onboard-systems-diagnostics",
    title: "Onboard electronics",
    category: "diagnostics",
    src: "https://images.unsplash.com/photo-1688457462495-1440d81f4ddb?w=1200&q=85",
    alt: "Modern vehicle center stack, touchscreen, and electronic controls evaluated during diagnostic and electrical-related service at Vocks Auto Repair, Orlando",
    width: 1200,
    height: 800,
  },
  {
    id: "brake-rotor-caliper-service",
    title: "Brake repair service",
    category: "brakes",
    src: "https://images.unsplash.com/photo-1760317890314-e964ffd7e6a6?w=1200&q=85",
    alt: "Close-up of a brake rotor and caliper during brake service at Vocks Auto Repair in Orlando, Florida",
    width: 1200,
    height: 800,
  },
  {
    id: "service-bay-workshop",
    title: "Shop service bay",
    category: "shop",
    src: "https://images.unsplash.com/photo-1730453075684-2ad6232ab451?w=1200&q=85",
    alt: "Clean auto repair service bay with lifts, tools, and a vehicle being serviced at Vocks Auto Repair",
    width: 1200,
    height: 800,
  },
  {
    id: "engine-bay-inspection",
    title: "Engine bay inspection",
    category: "engine",
    src: "https://images.unsplash.com/photo-1642426312110-65ac029a400b?w=1200&q=85",
    alt: "Close-up of engine components under the hood during mechanical inspection at Vocks Auto Repair, serving Orlando and Conway",
    width: 1200,
    height: 800,
  },
  {
    id: "belts-and-pulleys",
    title: "Belts & pulleys",
    category: "engine",
    src: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&q=85",
    alt: "Serpentine belt and pulley system in the engine bay during inspection at Vocks Auto Repair",
    width: 1200,
    height: 800,
  },
  {
    id: "technician-under-hood",
    title: "Repair in progress",
    category: "engine",
    src: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=1200&q=85",
    alt: "Auto repair technician working under the hood in a professional service bay at Vocks Auto Repair, Orlando",
    width: 1200,
    height: 800,
  },
  {
    id: "climate-ac-controls",
    title: "Climate & temperature controls",
    category: "ac",
    src: "https://images.unsplash.com/photo-1748170557381-7a1fc4c3ba45?w=1200&q=85",
    alt: "Vehicle temperature and climate control panel inspected during HVAC and cabin comfort service at Vocks Auto Repair, Orlando",
    width: 1200,
    height: 800,
  },
  {
    id: "battery-terminal-work",
    title: "Battery service",
    category: "battery",
    src: "https://images.unsplash.com/photo-1555140713-973b9f36cd1e?w=1200&q=85",
    alt: "Mechanic servicing a car battery and terminals during battery replacement at Vocks Auto Repair, Orlando FL",
    width: 1200,
    height: 800,
  },
  {
    id: "suspension-steering-underside",
    title: "Suspension inspection",
    category: "suspension",
    src: "https://images.unsplash.com/photo-1769218401807-5495675a2eb1?w=1200&q=85",
    alt: "Suspension, steering, and driveline components viewed from under the vehicle at Vocks Auto Repair",
    width: 1200,
    height: 800,
  },
  {
    id: "engine-wrench-repair",
    title: "Engine repair",
    category: "engine",
    src: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1200&q=85",
    alt: "Hands-on engine repair with tools in the engine compartment at Vocks Auto Repair",
    width: 1200,
    height: 800,
  },
  {
    id: "wiring-harness-electrical",
    title: "Wiring & electrical",
    category: "electrical",
    src: "https://images.unsplash.com/photo-1561338800-3aca39ac913e?w=1200&q=85",
    alt: "Engine-bay wiring, terminals, and electrical connections inspected during electrical diagnosis and repair at Vocks Auto Repair",
    width: 1200,
    height: 800,
  },
  {
    id: "engine-oil-service",
    title: "Engine oil service",
    category: "engine",
    src: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=1200&q=85",
    alt: "Technician adding engine oil during routine maintenance at Vocks Auto Repair, Orlando",
    width: 1200,
    height: 800,
  },
];

export type GalleryFilterId = "all" | GalleryCategory;

const categoryLabels: Record<GalleryCategory, string> = {
  diagnostics: "Diagnostics",
  brakes: "Brakes",
  engine: "Engine",
  ac: "A/C",
  battery: "Battery",
  electrical: "Electrical",
  suspension: "Suspension",
  shop: "Shop",
};

export function getCategoryLabel(category: GalleryCategory): string {
  return categoryLabels[category];
}

export const galleryFilterTabs: { id: GalleryFilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "diagnostics", label: "Diagnostics" },
  { id: "brakes", label: "Brakes" },
  { id: "engine", label: "Engine" },
  { id: "ac", label: "A/C" },
  { id: "battery", label: "Battery" },
  { id: "electrical", label: "Electrical" },
  { id: "suspension", label: "Suspension" },
  { id: "shop", label: "Shop" },
];

/** @deprecated Use `galleryItems` — same shape subset for legacy imports */
export type GalleryImage = Pick<GalleryItem, "id" | "src" | "alt" | "width" | "height">;

export const galleryImages: GalleryImage[] = galleryItems.map(({ id, src, alt, width, height }) => ({
  id,
  src,
  alt,
  width,
  height,
}));
