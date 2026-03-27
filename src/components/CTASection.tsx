import Link from "next/link";
import { site } from "@/lib/site";
import { ScrollReveal } from "@/components/ScrollReveal";

export function CTASection({
  title,
  subtitle,
  className,
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <section className={className}>
      <ScrollReveal>
        <div className="glass-panel relative overflow-hidden rounded-3xl px-6 py-12 sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-accent-blue/15 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            {subtitle ? <p className="mt-3 text-zinc-300">{subtitle}</p> : null}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${site.phoneTel}`}
                className="btn-primary focus-ring inline-flex h-12 items-center justify-center rounded-lg px-6 text-sm font-semibold text-white"
              >
                Call {site.phone}
              </a>
              <Link
                href={site.bookUrl}
                className="focus-ring inline-flex h-12 items-center justify-center rounded-lg border border-white/20 bg-white/5 px-6 text-sm font-semibold text-fg backdrop-blur-sm transition hover:border-accent-blue/50"
              >
                Schedule online
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
