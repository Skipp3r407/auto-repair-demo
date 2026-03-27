import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CTASection } from "@/components/CTASection";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Our Shop",
  description:
    "Learn about Vocks Auto Repair—a local Orlando shop for honest diagnostics, skilled mechanics, and service you can trust.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Skilled hands. Clear communication."
        description="We are a local team of technicians and service advisors who believe repair work should be understandable, fairly priced, and done once."
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-semibold text-white">How we operate</h2>
            <p className="mt-4 text-zinc-400">
              Every vehicle has a story—commutes, road trips, job sites. We listen first, inspect
              second, and recommend repairs based on evidence: measurements, tests, and what we would
              do on our own family cars.
            </p>
            <p className="mt-4 text-zinc-400">
              {site.name} invests in diagnostics equipment and ongoing training, but tools never
              replace judgment. If a repair can wait, we say so. If it cannot, we explain why in
              plain language.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <h2 className="font-display text-2xl font-semibold text-white">What you can expect</h2>
            <ul className="mt-4 space-y-3 text-zinc-400">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-6 shrink-0 rounded-full bg-accent" />
                Digital notes and photos when helpful—your car, your decision.
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-6 shrink-0 rounded-full bg-accent-blue" />
                Realistic timelines—we do not promise miracles, we deliver schedules we can keep.
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-6 shrink-0 rounded-full bg-white/40" />
                Respect for your budget—options when multiple paths exist.
              </li>
            </ul>
            <Link
              href="/services"
              className="focus-ring mt-8 inline-flex text-sm font-semibold text-accent-blue hover:text-sky-200"
            >
              Explore services
              <span className="ml-1" aria-hidden>
                →
              </span>
            </Link>
          </ScrollReveal>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <CTASection title="Visit the shop" subtitle="Call for same-day availability or book online." />
      </div>
    </>
  );
}
