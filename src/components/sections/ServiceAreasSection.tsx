import Link from "next/link";
import { cities } from "@/lib/cities";
import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

export function ServiceAreasSection() {
  return (
    <section className="border-y border-white/[0.07] bg-[#070708] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-accent to-accent-blue" aria-hidden />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Serving Orange County &amp; beyond
              </p>
            </div>
            <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Where we serve
            </h2>
            <div className="mt-4 h-px w-16 bg-white/30" />
            <p className="mt-6 text-zinc-400">
              Based in Orlando on Commerce Dr. Convenient for drivers across Central Florida who want
              clear estimates and repairs done right the first time.
            </p>
            <Link
              href="/service-areas"
              className="focus-ring mt-8 inline-flex items-center justify-center rounded-md border-2 border-accent bg-transparent px-6 py-3 text-sm font-bold uppercase tracking-wide text-accent transition hover:bg-accent hover:text-white"
            >
              All service areas
              <span className="ml-2" aria-hidden>
                →
              </span>
            </Link>
          </ScrollReveal>

          <div className="lg:col-span-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cities.map((c, i) => (
                <ScrollReveal key={c.slug} delay={i * 0.04}>
                  <Link
                    href={`/service-areas/${c.slug}`}
                    className={cn(
                      "group flex h-full min-h-[7.5rem] flex-col justify-center rounded-xl border bg-white/[0.02] p-5 text-center transition",
                      c.isShop
                        ? "border-accent/60 ring-1 ring-accent/25 hover:border-accent hover:bg-accent/5"
                        : "border-white/[0.07] hover:border-accent-blue/40 hover:bg-white/[0.03]",
                    )}
                  >
                    {c.isShop ? (
                      <span className="mx-auto mb-2 inline-flex rounded bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        Our shop
                      </span>
                    ) : null}
                    <span
                      className={cn(
                        "font-display text-lg font-bold uppercase tracking-wide",
                        c.isShop ? "text-accent" : "text-white group-hover:text-accent-blue",
                      )}
                    >
                      {c.name}
                    </span>
                    {c.isShop ? (
                      <span className="mt-1 text-xs text-zinc-500">Shop location · {site.address.city}</span>
                    ) : (
                      <span className="mt-1 text-xs text-zinc-500">{c.county}</span>
                    )}
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
