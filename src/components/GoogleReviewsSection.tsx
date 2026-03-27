"use client";

import Link from "next/link";
import { useReviews } from "@/hooks/useReviews";
import { site } from "@/lib/site";
import { ReviewCard } from "@/components/ReviewCard";
import { ScrollReveal } from "@/components/ScrollReveal";

export function GoogleReviewsSection({
  embedded = false,
  maxCards = 3,
}: {
  embedded?: boolean;
  /** Homepage shows 3; full reviews page can show more. */
  maxCards?: number;
}) {
  const data = useReviews();
  const rating = data?.rating ?? site.curatedRating;
  const count = data?.reviewCount ?? site.curatedReviewCount;
  const reviews = data?.reviews ?? [];
  const note = data?.attributionNote;
  const source = data?.source ?? "fallback";

  const cards = (reviews.length ? reviews : []).slice(0, maxCards);

  return (
    <section className={embedded ? "py-0" : "border-y border-white/[0.07] bg-[#070708] py-20 sm:py-24"}>
      <div className={embedded ? "" : "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"}>
        <ScrollReveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            — What people are saying
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Customer reviews
          </h2>
          <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-accent to-accent-blue" />
        </ScrollReveal>

        <ScrollReveal className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="font-display text-3xl font-bold text-accent sm:text-4xl">
              {rating.toFixed(1)}
            </span>
            <div>
              <p className="text-sm font-semibold text-accent" aria-hidden>
                ★★★★★
              </p>
              <p className="text-sm text-zinc-400">
                {count} reviews on Google
                {source === "google" ? (
                  <span className="ml-1 text-xs text-accent-blue">· Live</span>
                ) : null}
              </p>
            </div>
          </div>
          <p className="max-w-md text-sm text-zinc-500">
            {source === "google"
              ? "Recent feedback synced from Google Places."
              : "Set GOOGLE_PLACE_ID and a Places API key to show live Google reviews."}
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((r, i) => (
            <ScrollReveal key={r.id} delay={i * 0.05}>
              <ReviewCard review={r} />
            </ScrollReveal>
          ))}
        </div>

        {note ? <p className="mt-8 text-xs leading-relaxed text-zinc-500">{note}</p> : null}

        {!embedded ? (
          <div className="mt-10 flex flex-wrap justify-center gap-3 sm:justify-start">
            <Link
              href="/reviews"
              className="focus-ring inline-flex items-center justify-center rounded-md border border-white/15 px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-accent-blue/50"
            >
              All reviews
            </Link>
            <a
              href={site.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary focus-ring inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold text-white"
            >
              View on Google
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
