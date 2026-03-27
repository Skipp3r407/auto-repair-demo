import { NextResponse } from "next/server";
import { fallbackReviews, type ReviewsPayload, type ReviewDTO } from "@/lib/fallback-reviews";
import { site } from "@/lib/site";

type GoogleReview = {
  rating?: number;
  text?: { text?: string };
  relativePublishTimeDescription?: string;
  authorAttribution?: { displayName?: string; uri?: string };
};

type GooglePlaceResponse = {
  displayName?: { text?: string };
  rating?: number;
  userRatingCount?: number;
  reviews?: GoogleReview[];
};

function getEnv() {
  const apiKey =
    process.env.GOOGLE_MAPS_API_KEY ?? process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";
  const placeId = process.env.GOOGLE_PLACE_ID ?? process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID ?? "";
  const forceCurated = process.env.REVIEWS_CURATED_ONLY === "1";
  return { apiKey, placeId, forceCurated };
}

function mapGoogleReviews(rows: GoogleReview[]): ReviewDTO[] {
  return rows.slice(0, 8).map((r, i) => ({
    id: `g-${i}-${r.authorAttribution?.displayName ?? "review"}`,
    author: r.authorAttribution?.displayName ?? "Google user",
    rating: Math.min(5, Math.max(1, r.rating ?? 5)),
    text: r.text?.text ?? "",
    relativeTime: r.relativePublishTimeDescription,
    authorUrl: r.authorAttribution?.uri,
  }));
}

function buildFallbackPayload(reason?: string): ReviewsPayload {
  return {
    ...fallbackReviews,
    businessName: site.name,
    rating: site.curatedRating,
    reviewCount: site.curatedReviewCount,
    source: "fallback",
    error: reason,
    attributionNote:
      "Ratings reflect curated summary; testimonials are representative samples. See Google for live reviews.",
  };
}

export async function GET() {
  const { apiKey, placeId, forceCurated } = getEnv();

  if (forceCurated || !apiKey || !placeId) {
    return NextResponse.json(buildFallbackPayload(forceCurated ? "curated_mode" : "missing_config"));
  }

  try {
    const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
    const res = await fetch(url, {
      next: { revalidate: 3600 },
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "displayName,rating,userRatingCount,reviews",
      },
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        buildFallbackPayload(`google_http_${res.status}: ${text.slice(0, 200)}`),
      );
    }

    const data = (await res.json()) as GooglePlaceResponse;
    const businessName = data.displayName?.text ?? site.name;
    const rating = typeof data.rating === "number" ? data.rating : site.curatedRating;
    const reviewCount =
      typeof data.userRatingCount === "number" ? data.userRatingCount : site.curatedReviewCount;
    const mapped = data.reviews?.length ? mapGoogleReviews(data.reviews) : [];

    if (!mapped.length) {
      const payload: ReviewsPayload = {
        source: "curated",
        businessName,
        rating,
        reviewCount,
        reviews: fallbackReviews.reviews,
        attributionNote: "Summary from Google; detailed quotes shown are curated samples.",
      };
      return NextResponse.json(payload);
    }

    const payload: ReviewsPayload = {
      source: "google",
      businessName,
      rating,
      reviewCount,
      reviews: mapped,
      attributionNote:
        "Reviews supplied by Google. Experience may vary. Google's policies govern presentation of user content.",
    };

    return NextResponse.json(payload);
  } catch (e) {
    const message = e instanceof Error ? e.message : "unknown_error";
    return NextResponse.json(buildFallbackPayload(message));
  }
}
