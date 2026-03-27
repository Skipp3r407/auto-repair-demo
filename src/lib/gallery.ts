export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** Placeholder imagery — replace with real Vocks Auto Repair photos */
export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&q=80",
    alt: "Engine work — professional diagnosis and repair bay",
    width: 1200,
    height: 800,
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=1200&q=80",
    alt: "Shop interior — clean lifts and organized workspace",
    width: 1200,
    height: 800,
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    alt: "Repair in progress — brake and wheel service",
    width: 1200,
    height: 800,
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80",
    alt: "Vehicle in service bay — quality automotive care",
    width: 1200,
    height: 800,
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1200&q=80",
    alt: "Diagnostics — technology-driven troubleshooting",
    width: 1200,
    height: 800,
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1200&q=80",
    alt: "Professional tools and equipment ready for your vehicle",
    width: 1200,
    height: 800,
  },
];
