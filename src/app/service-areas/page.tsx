import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { cities } from "@/lib/cities";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Service Areas | Orlando & Conway",
  description:
    "Vocks Auto Repair serves Orlando, Conway, and nearby Central Florida neighborhoods. Local SEO pages for drivers near our shop.",
};

export default function ServiceAreasIndexPage() {
  return (
    <>
      <PageHeader
        eyebrow="Service areas"
        title="Local repair for Central Florida"
        description="Drivers from neighboring cities rely on the same honest process—clear findings, fair estimates, and careful work."
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((c, i) => (
            <ScrollReveal key={c.slug} delay={i * 0.03}>
              <Link
                href={`/service-areas/${c.slug}`}
                className="flex h-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition hover:-translate-y-0.5 hover:border-accent-blue/30"
              >
                <p className="font-display text-lg font-semibold text-white">{c.name}</p>
                <p className="mt-1 text-xs text-zinc-500">{c.county}</p>
                <p className="mt-3 flex-1 text-sm text-zinc-400">{c.intro}</p>
                <span className="mt-4 text-sm font-semibold text-accent-blue">View local page →</span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </>
  );
}
