import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cities, getCityBySlug } from "@/lib/cities";
import { services } from "@/lib/services";
import { PageHeader } from "@/components/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CTASection } from "@/components/CTASection";
import { site } from "@/lib/site";

type Props = {
  params: Promise<{ city: string }>;
  searchParams: Promise<{ service?: string }>;
};

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const c = getCityBySlug(city);
  if (!c) return {};
  return {
    title: c.metaTitle,
    description: c.metaDescription,
  };
}

export default async function CityPage({ params, searchParams }: Props) {
  const { city } = await params;
  const { service: serviceSlug } = await searchParams;
  const c = getCityBySlug(city);
  if (!c) notFound();

  const highlighted = serviceSlug ? services.find((s) => s.slug === serviceSlug) : undefined;

  return (
    <>
      <PageHeader
        eyebrow="Service area"
        title={`Auto repair serving ${c.name}, ${site.address.state}`}
        description={c.intro}
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        {highlighted ? (
          <ScrollReveal className="mb-10 rounded-2xl border border-accent-blue/25 bg-accent-blue/5 px-5 py-4 text-sm text-zinc-200">
            You are viewing services with <strong className="text-white">{highlighted.title}</strong>{" "}
            highlighted.{" "}
            <Link className="font-semibold text-accent-blue hover:text-sky-200" href={`/services/${highlighted.slug}`}>
              Open the full service page
            </Link>
            .
          </ScrollReveal>
        ) : null}
        <div className="grid gap-12 lg:grid-cols-2">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-semibold text-white">Why {c.name} drivers choose us</h2>
            <p className="mt-4 text-zinc-400">
              Convenient access to experienced technicians and transparent estimates—without driving
              across the region for inconsistent work.
            </p>
            <ul className="mt-6 space-y-3 text-zinc-400">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-5 shrink-0 rounded-full bg-accent" />
                Same team and quality standards at our Orlando shop on Commerce Dr
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-5 shrink-0 rounded-full bg-accent-blue" />
                Fleet-friendly scheduling for small commercial accounts
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-5 shrink-0 rounded-full bg-white/40" />
                Clear communication by phone or email
              </li>
            </ul>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <h2 className="font-display text-2xl font-semibold text-white">Popular services</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {services.slice(0, 8).map((s) => (
                <li key={s.slug}>
                  <Link
                    className="block rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-sm text-zinc-300 transition hover:border-accent/30 hover:text-white"
                    href={`/services/${s.slug}`}
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/services"
              className="focus-ring mt-6 inline-flex text-sm font-semibold text-accent-blue hover:text-sky-200"
            >
              Browse all services
              <span className="ml-1" aria-hidden>
                →
              </span>
            </Link>
          </ScrollReveal>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <CTASection
          title={`Book from ${c.name}`}
          subtitle={`Call ${site.phone} for same-day openings when available.`}
        />
      </div>
    </>
  );
}
