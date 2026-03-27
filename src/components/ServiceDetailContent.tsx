import type { ReactNode } from "react";
import Link from "next/link";
import type { ServiceDef } from "@/lib/services";
import { services } from "@/lib/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { site } from "@/lib/site";
import { ScrollReveal } from "@/components/ScrollReveal";

function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
      <span
        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-bold text-accent"
        aria-hidden
      >
        ✓
      </span>
      <span>{children}</span>
    </li>
  );
}

export function ServiceDetailContent({ service: s }: { service: ServiceDef }) {
  const related =
    (s.relatedSlugs ?? [])
      .map((slug) => services.find((x) => x.slug === slug))
      .filter((x): x is ServiceDef => Boolean(x));

  return (
    <ScrollReveal>
      <div className="inline-flex rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <ServiceIcon icon={s.icon} className="h-10 w-10 text-accent-blue" aria-hidden />
      </div>
      <p className="mt-5 text-sm font-medium text-zinc-500">
        Professional {s.title.toLowerCase()} for Orlando, Conway, and Central Florida drivers.
      </p>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
          What this service includes
        </h2>
        <ul className="mt-4 space-y-3">
          {s.whatIncludes.map((line) => (
            <CheckItem key={line}>{line}</CheckItem>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
          Why this service is important
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">{s.whyImportant}</p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
          Signs you may need this service
        </h2>
        <ul className="mt-4 space-y-3">
          {s.signs.map((line) => (
            <CheckItem key={line}>{line}</CheckItem>
          ))}
        </ul>
      </section>

      <div className="mt-10 rounded-2xl border border-accent/25 bg-accent/[0.06] p-5 sm:p-6">
        <p className="text-sm font-medium leading-relaxed text-zinc-100 sm:text-base">{s.ctaLine}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={`tel:${site.phoneTel}`}
            className="btn-primary focus-ring inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-bold text-white"
          >
            Call {site.phone}
          </a>
          <Link
            href="/contact#schedule"
            className="focus-ring inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/[0.04] px-5 py-2.5 text-sm font-bold text-fg transition hover:border-accent-blue/40"
          >
            Book service
          </Link>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-12 border-t border-white/[0.08] pt-10">
          <h2 className="font-display text-lg font-semibold text-white sm:text-xl">Related services</h2>
          <p className="mt-2 text-sm text-zinc-500">
            Customers who schedule {s.title.toLowerCase()} often ask about these as well.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/services/${r.slug}`}
                  className="focus-ring inline-flex rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:border-accent-blue/35 hover:text-white"
                >
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </ScrollReveal>
  );
}
