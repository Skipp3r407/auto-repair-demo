import { cn } from "@/lib/cn";
import type { ReviewDTO } from "@/lib/fallback-reviews";
import { site } from "@/lib/site";

function Stars({ value }: { value: number }) {
  const n = Math.round(value);
  return (
    <span className="flex gap-0.5" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={cn("h-4 w-4", i < n ? "text-accent" : "text-zinc-600")}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z" />
        </svg>
      ))}
    </span>
  );
}

function QuoteIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M7.17 6c-1.65 0-2.83 1.42-2.83 3.2 0 1.05.5 1.95 1.28 2.55-.35.85-.98 1.52-1.72 1.92.65-.1 1.32-.2 1.97-.2 2.21 0 4.11 1.45 4.63 3.53h2.09C12.63 14.5 10.17 12 7.17 12c-.45 0-.88.05-1.3.14C4.34 11.32 3 9.45 3 7.2 3 4.43 4.9 2 7.17 2h2zm10 0c-1.65 0-2.83 1.42-2.83 3.2 0 1.05.5 1.95 1.28 2.55-.35.85-.98 1.52-1.72 1.92.65-.1 1.32-.2 1.97-.2 2.21 0 4.11 1.45 4.63 3.53h2.09C22.63 14.5 20.17 12 17.17 12c-.45 0-.88.05-1.3.14C14.34 11.32 13 9.45 13 7.2 13 4.43 14.9 2 17.17 2h2z" />
    </svg>
  );
}

export function ReviewCard({ review }: { review: ReviewDTO }) {
  const googleHref = review.authorUrl ?? site.googleReviewsUrl;

  return (
    <figure className="relative flex h-full flex-col overflow-hidden rounded-xl border border-accent-blue/25 bg-[#0c0c0f] p-6 pt-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition hover:border-accent-blue/45">
      <QuoteIcon className="absolute left-4 top-3 h-8 w-8 text-accent/25" />
      <div className="flex items-start justify-between gap-3">
        <Stars value={review.rating} />
      </div>
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-zinc-300">
        “{review.text}”
      </blockquote>
      {review.relativeTime ? (
        <p className="mt-2 text-xs text-zinc-500">{review.relativeTime}</p>
      ) : null}
      <div className="mt-6 flex items-end justify-between gap-3 border-t border-white/[0.06] pt-4">
        <figcaption className="text-xs font-bold uppercase tracking-wide text-white">
          {review.authorUrl ? (
            <a
              href={review.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-blue"
            >
              {review.author}
            </a>
          ) : (
            review.author
          )}
        </figcaption>
        <a
          href={googleHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold uppercase tracking-wider text-accent-blue transition hover:text-sky-200"
        >
          Google
        </a>
      </div>
    </figure>
  );
}
