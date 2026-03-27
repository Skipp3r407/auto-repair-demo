import Link from "next/link";
import { services, featuredServiceSlugs } from "@/lib/services";
import { ServiceGridCard } from "@/components/ServiceGridCard";
import { ScrollReveal } from "@/components/ScrollReveal";

export function ServicesPreview() {
  const list = featuredServiceSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <section className="bg-[#08080a] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            What we do
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Full auto repair services
          </h2>
          <div className="mt-4 h-px w-16 bg-gradient-to-r from-accent to-accent-blue" />
          <p className="mt-4 max-w-2xl text-zinc-400">
            Tap any service for a full breakdown—what is included, why it matters, warning signs, and
            how to book. Serving Orlando, Conway, and nearby with honest recommendations.
          </p>
        </ScrollReveal>

        <div className="mt-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02]">
          <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((s, i) => (
              <ScrollReveal key={s.slug} delay={i * 0.03}>
                <ServiceGridCard service={s} />
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ScrollReveal className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/services"
            className="btn-primary focus-ring inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold text-white"
          >
            View all services
            <span className="ml-2" aria-hidden>
              →
            </span>
          </Link>
          <p className="text-sm text-zinc-500">
            Need something specific?{" "}
            <Link href="/contact" className="font-semibold text-accent-blue hover:text-sky-200">
              Message the shop
            </Link>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
