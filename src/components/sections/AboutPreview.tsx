import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/lib/site";

export function AboutPreview() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <ScrollReveal direction="left">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              About {site.name}
            </h2>
            <p className="mt-4 text-lg font-medium leading-relaxed text-zinc-200">
              {site.name} is a trusted local auto repair shop serving Orlando and Conway with
              reliable, honest, and high-quality automotive services.
            </p>
            <p className="mt-4 text-zinc-400">
              Whether you need maintenance, diagnostics, or a major repair, you get straight answers,
              fair pricing, and work done with pride—exactly what you want when your vehicle matters.
            </p>
            <Link
              href="/about"
              className="focus-ring mt-6 inline-flex items-center text-sm font-semibold text-accent-blue hover:text-sky-200"
            >
              Learn more about us
              <span className="ml-1" aria-hidden>
                →
              </span>
            </Link>
          </ScrollReveal>
          <ScrollReveal direction="right" className="glass-panel rounded-3xl p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Why drivers pick us
            </p>
            <ul className="mt-6 space-y-4 text-sm text-zinc-300">
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden />
                Commerce Dr location—convenient for Orlando &amp; Conway
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent-blue" aria-hidden />
                Full-service repair with modern diagnostic equipment
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-white/40" aria-hidden />
                <a
                  href={`tel:${site.phoneTel}`}
                  className="font-semibold text-white hover:text-accent-blue"
                >
                  Call {site.phone}
                </a>{" "}
                for honest recommendations
              </li>
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
