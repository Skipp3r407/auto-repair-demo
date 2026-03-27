"use client";

import { useReviews } from "@/hooks/useReviews";
import { site } from "@/lib/site";

type Props = {
  className?: string;
};

/** Floating badge; uses live Google Places data when `GOOGLE_PLACE_ID` + API key are set. */
export function GoogleRatingBadge({ className }: Props) {
  const data = useReviews();
  const rating = data?.rating ?? site.curatedRating;
  const count = data?.reviewCount ?? site.curatedReviewCount;

  return (
    <div
      className={
        className ??
        "absolute bottom-5 right-5 z-10 flex min-w-[8.5rem] flex-col items-center justify-center rounded-lg bg-gradient-to-br from-accent to-rose-900 px-4 py-3 text-center shadow-[0_16px_40px_rgba(0,0,0,0.45)] ring-1 ring-white/15"
      }
    >
      <span className="font-display text-3xl font-bold leading-none text-white">
        {rating.toFixed(1)}
      </span>
      <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/90">
        Google rating
      </span>
      <span className="mt-0.5 text-[10px] text-white/70">{count} reviews</span>
    </div>
  );
}
