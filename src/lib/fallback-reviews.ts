export type ReviewDTO = {
  id: string;
  author: string;
  rating: number;
  text: string;
  relativeTime?: string;
  authorUrl?: string;
};

export type ReviewsPayload = {
  source: "google" | "fallback" | "curated";
  businessName: string;
  rating: number;
  reviewCount: number;
  reviews: ReviewDTO[];
  attributionNote?: string;
  error?: string;
};

export const fallbackReviews: ReviewsPayload = {
  source: "fallback",
  businessName: "Vocks Auto Repair",
  rating: 4.9,
  reviewCount: 87,
  reviews: [
    {
      id: "fb-1",
      author: "Michael R.",
      rating: 5,
      text: "Straightforward shop—told me what the truck actually needed for brakes. Fair price and done on time.",
      relativeTime: "Recently",
    },
    {
      id: "fb-2",
      author: "Sarah L.",
      rating: 5,
      text: "Check engine light was stressing me out. They explained the code, fixed it, and no upsell nonsense.",
      relativeTime: "Recently",
    },
    {
      id: "fb-3",
      author: "David K.",
      rating: 5,
      text: "A/C blowing warm in July—not fun. Vocks got it cold again quickly. Professional crew.",
      relativeTime: "Recently",
    },
    {
      id: "fb-4",
      author: "Tanya M.",
      rating: 5,
      text: "Local shop that treats you like a neighbor. Oil change plus they caught a worn belt before it failed.",
      relativeTime: "Recently",
    },
    {
      id: "fb-5",
      author: "James P.",
      rating: 5,
      text: "Good communication from drop-off to pickup. Pricing was clear and the car drives smooth again.",
      relativeTime: "Recently",
    },
    {
      id: "fb-6",
      author: "Nicole H.",
      rating: 5,
      text: "Finally a mechanic I trust near Conway. They showed me the old parts and explained everything patiently.",
      relativeTime: "Recently",
    },
  ],
  attributionNote:
    "Sample testimonials shown when Google reviews are not connected. Connect the Places API to display live reviews.",
};
