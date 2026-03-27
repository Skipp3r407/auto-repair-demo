"use client";

import { useEffect, useState } from "react";
import type { ReviewsPayload } from "@/lib/fallback-reviews";

let cache: ReviewsPayload | null = null;
let inflight: Promise<ReviewsPayload> | null = null;

function loadReviews(): Promise<ReviewsPayload> {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = fetch("/api/reviews", { cache: "no-store" })
      .then((r) => r.json())
      .then((data: ReviewsPayload) => {
        cache = data;
        return data;
      })
      .finally(() => {
        inflight = null;
      });
  }
  return inflight as Promise<ReviewsPayload>;
}

/** Client hook; dedupes concurrent /api/reviews fetches across components. */
export function useReviews() {
  const [data, setData] = useState<ReviewsPayload | null>(cache);

  useEffect(() => {
    let cancel = false;
    loadReviews().then((d) => {
      if (!cancel) setData(d);
    });
    return () => {
      cancel = true;
    };
  }, []);

  return data;
}
