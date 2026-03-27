import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { ScrollReveal } from "@/components/ScrollReveal";
import { HeroInfoBar } from "@/components/HeroInfoBar";

function Stars() {
  return (
    <div className="flex justify-center gap-0.5 text-amber-400" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z" />
        </svg>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1920&q=80"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070708]/96 via-[#09090b]/90 to-[#09090b]/75" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(56,189,248,0.1),_transparent_55%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-12 pt-20 sm:px-6 sm:pb-14 sm:pt-24 lg:px-8 lg:pb-16 lg:pt-28">
        <div className="max-w-3xl">
          <ScrollReveal direction="left">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent-blue sm:text-xs">
              Vocks Auto Repair · Orlando, FL
            </p>
            <h1 className="font-display mt-4 text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.05]">
              Reliable auto repair in Orlando.{" "}
              <em className="not-italic text-gradient">Done right.</em>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Honest service. Fast turnaround. Quality repairs for all makes and models.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.06} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`tel:${site.phoneTel}`}
              className="btn-primary focus-ring inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-md px-6 text-sm font-bold uppercase tracking-wide text-white sm:min-w-[240px] sm:flex-none"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M5 4h4l2 4-2 1.5c1 2 3.5 4.5 5.5 5.5L16 13l4 2v4a1 1 0 0 1-1.1 1C8.44 19 5 9.56 5 5.1A1 1 0 0 1 6 4Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
              Call {site.phone}
            </a>
            <Link
              href="/services"
              className="focus-ring inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-md border-2 border-white/90 bg-transparent px-6 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10 sm:min-w-[200px] sm:flex-none"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="m14.7 6.3 1.4-1.4M4 13h3l3-8 4 18 3-9h4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Our services
            </Link>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.1} className="mt-10">
            <div className="grid gap-6 border-y border-white/15 py-8 sm:grid-cols-3 sm:gap-4">
              <div className="text-center sm:border-r sm:border-white/10 sm:pr-4">
                <Stars />
                <p className="mt-2 text-lg font-bold text-white">
                  {site.curatedRating.toFixed(1)} on Google
                </p>
                <p className="text-xs uppercase tracking-wider text-zinc-500">
                  {site.curatedReviewCount}+ reviews
                </p>
              </div>
              <div className="text-center sm:border-r sm:border-white/10 sm:pr-4">
                <p className="text-2xl font-bold text-white sm:text-3xl">Open weekdays</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-zinc-500">
                  {site.hours.weekdays}
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white sm:text-3xl">All makes</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-zinc-500">
                  Foreign &amp; domestic
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.14} className="mt-8 flex flex-col items-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-zinc-500">Scroll</p>
            <svg className="mt-1 h-5 w-5 text-zinc-500" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </ScrollReveal>
        </div>
      </div>

      <HeroInfoBar />
    </section>
  );
}
