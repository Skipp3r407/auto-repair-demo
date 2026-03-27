import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description:
    "Read Google reviews for Vocks Auto Repair in Orlando. Honest feedback from local drivers on repairs and service.",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reviews"
        title="Feedback from drivers like you"
        description="We are proud when customers take time to share their experience. See what neighbors are saying—or leave your own review on Google."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-3xl">
          <p className="text-zinc-400">
            Ratings reflect our commitment to clear communication and careful work. If something
            missed the mark, we want to know—call the shop directly so we can make it right.
          </p>
        </ScrollReveal>
        <div className="mt-10">
          <GoogleReviewsSection embedded maxCards={6} />
        </div>
        <ScrollReveal className="mt-10 flex flex-wrap gap-3">
          <a
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary focus-ring inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold text-white"
          >
            View More on Google
          </a>
          <a
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center justify-center rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-fg transition hover:border-accent-blue/50"
          >
            Leave a review
          </a>
        </ScrollReveal>
      </div>
    </>
  );
}
