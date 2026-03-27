"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { cities } from "@/lib/cities";
import { cn } from "@/lib/cn";

type Mega = null | "services" | "areas";

function Chevron({ open, className }: { open?: boolean; className?: string }) {
  return (
    <svg
      className={cn("h-4 w-4 transition-transform", open && "rotate-180", className)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mega, setMega] = useState<Mega>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMega(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMega(null);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const linkBase =
    "focus-ring rounded-md px-2.5 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 transition hover:text-white sm:px-3 sm:text-sm";

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "sticky top-0 z-50 w-full border-b border-white/10 transition-shadow duration-300",
          scrolled ? "bg-[#070708]/95 shadow-[0_8px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl" : "bg-[#08080a]/90 backdrop-blur-md",
        )}
      >
        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-accent to-accent-blue/60" aria-hidden />

        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="focus-ring group flex shrink-0 items-center gap-3 leading-tight"
            onClick={() => {
              setMega(null);
              setMobileOpen(false);
            }}
          >
            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-zinc-900 shadow-[0_4px_20px_rgba(0,0,0,0.45)] ring-1 ring-white/5">
              <Image
                src="/car-hood-open.jpg"
                alt="Car engine with hood open"
                width={88}
                height={88}
                className="h-full w-full object-cover"
                sizes="44px"
                priority
              />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                VOCKS{" "}
                <span className="bg-gradient-to-r from-accent to-rose-400 bg-clip-text text-transparent">
                  AUTO REPAIR
                </span>
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-accent-blue sm:text-[10px]">
                Orlando, FL — Conway
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            <Link href="/" className={linkBase}>
              Home
            </Link>
            <Link href="/about" className={linkBase}>
              About
            </Link>

            <div className="relative">
              <button
                type="button"
                className={cn(
                  linkBase,
                  "inline-flex items-center gap-1",
                  mega === "services" && "bg-white/10 text-white",
                )}
                aria-expanded={mega === "services"}
                aria-haspopup="true"
                onClick={(e) => {
                  e.stopPropagation();
                  setMega((m) => (m === "services" ? null : "services"));
                }}
              >
                Services
                <Chevron open={mega === "services"} />
              </button>
            </div>

            <div className="relative">
              <button
                type="button"
                className={cn(
                  linkBase,
                  "inline-flex items-center gap-1",
                  mega === "areas" && "bg-white/10 text-white",
                )}
                aria-expanded={mega === "areas"}
                aria-haspopup="true"
                onClick={(e) => {
                  e.stopPropagation();
                  setMega((m) => (m === "areas" ? null : "areas"));
                }}
              >
                Service areas
                <Chevron open={mega === "areas"} />
              </button>
            </div>

            <Link href="/reviews" className={linkBase}>
              Reviews
            </Link>
            <Link href="/faq" className={linkBase}>
              FAQ
            </Link>
            <Link href="/gallery" className={linkBase}>
              Gallery
            </Link>
            <Link href="/contact" className={linkBase}>
              Contact
            </Link>
          </nav>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <span className="text-sm font-semibold text-white">{site.phone}</span>
            <Link
              href={site.bookUrl}
              className="focus-ring inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-zinc-900 shadow-lg transition hover:bg-zinc-100"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 3v4M16 3v4M4 11h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              Schedule
            </Link>
          </div>

          <button
            type="button"
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-1.5" aria-hidden>
              <span
                className={cn(
                  "block h-0.5 w-6 bg-fg transition-transform",
                  mobileOpen && "translate-y-2 rotate-45",
                )}
              />
              <span className={cn("block h-0.5 w-6 bg-fg transition-opacity", mobileOpen && "opacity-0")} />
              <span
                className={cn(
                  "block h-0.5 w-6 bg-fg transition-transform",
                  mobileOpen && "-translate-y-2 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>

        <AnimatePresence>
          {mega === "services" ? (
            <motion.div
              key="mega-services"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="hidden overflow-hidden border-t border-white/10 bg-[#0a0a0c] lg:block"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
                <div className="relative border-white/10 lg:col-span-4 lg:border-r lg:pr-10">
                  <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-accent-blue">What we do</p>
                  <p className="font-display mt-4 text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
                    Full-service repair
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    Maintenance, diagnostics, and repair for Orlando and Conway—clear estimates and
                    quality workmanship on every visit.
                  </p>
                  <Link
                    href="/services"
                    className="focus-ring mt-6 inline-flex items-center gap-2 border border-accent-blue/40 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-accent-blue transition hover:border-accent-blue hover:bg-accent-blue/10"
                    onClick={() => setMega(null)}
                  >
                    All services
                    <span aria-hidden>→</span>
                  </Link>
                </div>
                <div className="lg:col-span-8">
                  <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-1">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="focus-ring flex items-center gap-2 rounded-lg py-2 text-sm font-bold uppercase tracking-wide text-zinc-200 transition hover:bg-white/5 hover:text-white"
                          onClick={() => setMega(null)}
                        >
                          <span className="text-accent" aria-hidden>
                            ›
                          </span>
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <AnimatePresence>
          {mega === "areas" ? (
            <motion.div
              key="mega-areas"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="hidden overflow-hidden border-t border-white/10 bg-[#0a0a0c] lg:block"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
                <div className="relative border-white/10 lg:col-span-4 lg:border-r lg:pr-10">
                  <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-accent-blue">Where we serve</p>
                  <p className="font-display mt-4 text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
                    Orlando metro
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    Based on Commerce Dr. Convenient for drivers in Orlando, Conway, and nearby
                    Central Florida communities.
                  </p>
                  <Link
                    href="/service-areas"
                    className="focus-ring mt-6 inline-flex items-center gap-2 border border-accent-blue/40 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-accent-blue transition hover:border-accent-blue hover:bg-accent-blue/10"
                    onClick={() => setMega(null)}
                  >
                    All areas
                    <span aria-hidden>→</span>
                  </Link>
                </div>
                <div className="lg:col-span-8">
                  <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {cities.map((c) => (
                      <li key={c.slug}>
                        <Link
                          href={`/service-areas/${c.slug}`}
                          className="focus-ring flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:border-accent/40 hover:bg-white/[0.04]"
                          onClick={() => setMega(null)}
                        >
                          {c.name}
                          {c.slug === "orlando" ? (
                            <span className="shrink-0 rounded bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-zinc-900">
                              Our shop
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 34 }}
              className="glass-panel absolute right-0 top-0 flex h-full w-[min(100%,400px)] flex-col overflow-y-auto border-l border-white/10 bg-[#0a0a0c]/98 p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="mt-14 text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">Menu</p>
              <div className="mt-4 flex flex-col gap-1 border-b border-white/10 pb-4">
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About" },
                  { href: "/services", label: "Services" },
                  { href: "/service-areas", label: "Service Areas" },
                  { href: "/reviews", label: "Reviews" },
                  { href: "/faq", label: "FAQ" },
                  { href: "/gallery", label: "Gallery" },
                  { href: "/contact", label: "Contact" },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="focus-ring rounded-lg px-3 py-2.5 text-sm font-semibold text-zinc-200 hover:bg-white/5"
                    onClick={() => setMobileOpen(false)}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.3em] text-accent-blue">Services</p>
              <div className="mt-2 flex max-h-48 flex-col gap-0.5 overflow-y-auto">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="focus-ring rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"
                    onClick={() => setMobileOpen(false)}
                  >
                    {s.title}
                  </Link>
                ))}
                <Link
                  href="/services"
                  className="mt-1 px-3 py-2 text-sm font-semibold text-accent-blue"
                  onClick={() => setMobileOpen(false)}
                >
                  View all →
                </Link>
              </div>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.3em] text-accent-blue">Service areas</p>
              <div className="mt-2 flex flex-col gap-1">
                {cities.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/service-areas/${c.slug}`}
                    className="focus-ring rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-white/5"
                    onClick={() => setMobileOpen(false)}
                  >
                    {c.name}, FL
                  </Link>
                ))}
              </div>
              <div className="mt-auto flex flex-col gap-2 border-t border-white/10 pt-5">
                <a
                  href={`tel:${site.phoneTel}`}
                  className="focus-ring btn-primary rounded-lg py-3 text-center text-sm font-bold text-white"
                >
                  CALL NOW
                </a>
                <Link
                  href={site.bookUrl}
                  className="focus-ring rounded-lg border border-white/15 py-3 text-center text-sm font-bold text-fg"
                  onClick={() => setMobileOpen(false)}
                >
                  SCHEDULE
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
