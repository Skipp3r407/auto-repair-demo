import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServiceBySlug, services } from "@/lib/services";
import { PageHeader } from "@/components/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CTASection } from "@/components/CTASection";
import { cities } from "@/lib/cities";
import { ServiceIcon } from "@/components/ServiceIcon";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Service"
        title={s.title}
        description={s.short}
      />
      <article className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <ScrollReveal>
            <div className="inline-flex rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <ServiceIcon icon={s.icon} className="h-10 w-10 text-accent-blue" />
            </div>
            <h2 className="font-display mt-6 text-2xl font-semibold text-white">How we help</h2>
            <p className="mt-4 text-lg leading-relaxed text-zinc-300">{s.description}</p>
            <h3 className="font-display mt-10 text-xl font-semibold text-white">What we focus on</h3>
            <ul className="mt-4 space-y-3 text-zinc-400">
              {s.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-5 shrink-0 rounded-full bg-accent" />
                  {h}
                </li>
              ))}
            </ul>
          </ScrollReveal>
          <ScrollReveal direction="right" className="glass-panel rounded-3xl p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Schedule this service
            </p>
            <p className="mt-3 text-sm text-zinc-400">
              Call <a className="font-semibold text-white hover:text-accent-blue" href={`tel:${site.phoneTel}`}>{site.phone}</a>{" "}
              or request an appointment online.
            </p>
            <Link
              href="/contact#schedule"
              className="btn-primary focus-ring mt-5 inline-flex w-full items-center justify-center rounded-lg py-3 text-sm font-semibold text-white"
            >
              Book now
            </Link>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
                Popular in
              </p>
              <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                {cities.slice(0, 4).map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/service-areas/${c.slug}?service=${encodeURIComponent(s.slug)}`}
                      className="rounded-full border border-white/10 px-3 py-1 text-zinc-300 hover:border-accent-blue/40 hover:text-white"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/services" className="focus-ring mt-4 inline-block text-sm font-semibold text-accent-blue">
                ← All services
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </article>
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <CTASection title={`Questions about ${s.title.toLowerCase()}?`} />
      </div>
    </>
  );
}
