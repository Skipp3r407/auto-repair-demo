"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { GoogleRatingBadge } from "@/components/GoogleRatingBadge";
import { ScrollReveal } from "@/components/ScrollReveal";
import { galleryImages } from "@/lib/gallery";
import { site } from "@/lib/site";

const features: {
  title: string;
  body: string;
  icon: (props: { className?: string }) => ReactNode;
}[] = [
  {
    title: "Upfront estimates, always",
    body: "You get a clear price before we start. No surprise charges at pickup—no work without your approval.",
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
        />
      </svg>
    ),
  },
  {
    title: "Clear communication",
    body: "We walk you through what we found, why it matters, and what can wait versus what needs attention now.",
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    ),
  },
  {
    title: "All makes & models",
    body: "Foreign or domestic, daily driver or work truck—one shop for diagnostics, maintenance, and major repairs.",
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        />
        <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Local & trusted",
    body: `${site.name} is built for repeat customers—honest work, fair pricing, and a team that answers the phone.`,
    icon: ({ className }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

const heroImg = galleryImages[1]!;

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-[#09090b] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,_rgba(56,189,248,0.06),_transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal direction="right" className="relative">
            <div className="relative aspect-[4/5] max-h-[min(520px,70vh)] overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900 shadow-[0_32px_80px_rgba(0,0,0,0.55)]">
              <Image
                src={heroImg.src}
                alt={heroImg.alt}
                width={heroImg.width}
                height={heroImg.height}
                className="h-full w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <GoogleRatingBadge />
            </div>
          </ScrollReveal>

          <div>
            <ScrollReveal direction="left">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gradient-to-r from-accent to-accent-blue" aria-hidden />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Why {site.name}
                </p>
              </div>
              <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                The shop Orlando trusts
              </h2>
              <div className="mt-4 h-px w-16 bg-white/30" />
              <p className="mt-6 text-zinc-400">
                We built this shop on straight answers and careful work—so you always know what your
                vehicle needs and what it costs before we turn a wrench.
              </p>
            </ScrollReveal>

            <div className="mt-10 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {features.map((f, i) => (
                <ScrollReveal key={f.title} delay={i * 0.06} direction="left">
                  <div className="flex gap-4 py-6 first:pt-0 last:pb-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-accent/35 bg-white/[0.03] text-accent">
                      <f.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold uppercase tracking-[0.04em] text-white">
                        {f.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.body}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
