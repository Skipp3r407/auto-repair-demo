export const site = {
  name: "Vocks Auto Repair",
  legalName: "Vocks Auto Repair",
  tagline: "Honest service. Fast turnaround. Quality repairs for Orlando drivers.",
  phone: "(407) 283-4273",
  phoneTel: "+14072834273",
  email: "vocksautorepair@gmail.com",
  address: {
    street: "5660 Commerce Dr Suite 4",
    city: "Orlando",
    state: "FL",
    zip: "32839",
  },
  hours: {
    weekdays: "Mon–Fri: 8:00am – 5:30pm",
    saturday: "Sat: By appointment",
    sunday: "Sun: Closed",
  },
  /** Footer / schema-style hour rows */
  hoursTable: [
    { day: "Monday", hours: "8:00 AM – 5:30 PM" },
    { day: "Tuesday", hours: "8:00 AM – 5:30 PM" },
    { day: "Wednesday", hours: "8:00 AM – 5:30 PM" },
    { day: "Thursday", hours: "8:00 AM – 5:30 PM" },
    { day: "Friday", hours: "8:00 AM – 5:30 PM" },
    { day: "Saturday", hours: "By appointment" },
    { day: "Sunday", hours: "Closed" },
  ] as const,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=5660+Commerce+Dr+Suite+4+Orlando+FL+32839",
  googleReviewsUrl:
    process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL ??
    "https://www.google.com/maps/search/?api=1&query=Vocks+Auto+Repair+Orlando+FL",
  curatedRating: Number(process.env.NEXT_PUBLIC_REVIEW_RATING ?? 4.9),
  curatedReviewCount: Number(process.env.NEXT_PUBLIC_REVIEW_COUNT ?? 87),
  bookUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "/contact#schedule",
  social: {
    facebook: "",
    instagram: "",
  },
} as const;

export function formatAddress(oneLine = false): string {
  const { street, city, state, zip } = site.address;
  return oneLine ? `${street}, ${city}, ${state} ${zip}` : `${street}\n${city}, ${state} ${zip}`;
}

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  formatAddress(true),
)}&output=embed`;
