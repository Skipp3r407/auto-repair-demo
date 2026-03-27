import { site } from "@/lib/site";
import type { FaqItem } from "@/lib/faq";
import type { ReviewDTO } from "@/lib/fallback-reviews";

export function localBusinessJsonLd(overrides?: {
  ratingValue?: number;
  reviewCount?: number;
  reviews?: ReviewDTO[];
}) {
  const rating = overrides?.ratingValue ?? site.curatedRating;
  const reviewCount = overrides?.reviewCount ?? site.curatedReviewCount;
  const reviews = overrides?.reviews?.slice(0, 5);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;

  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: site.legalName,
    ...(baseUrl ? { image: `${baseUrl}/og` } : {}),
    ...(baseUrl ? { url: baseUrl } : {}),
    telephone: site.phoneTel,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: "US",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "13:00",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Orlando", containedInPlace: { "@type": "State", name: "Florida" } },
      { "@type": "City", name: "Conway", containedInPlace: { "@type": "State", name: "Florida" } },
    ],
    priceRange: "$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: rating,
      reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    review: reviews?.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      reviewRating: { "@type": "Rating", ratingValue: r.rating },
      reviewBody: r.text,
    })),
  };
}

export function faqPageJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
