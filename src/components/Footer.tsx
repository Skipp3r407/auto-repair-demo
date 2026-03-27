import Link from "next/link";
import { site, formatAddress } from "@/lib/site";
import { services } from "@/lib/services";
import { cities } from "@/lib/cities";
import { cn } from "@/lib/cn";
import { FooterHours } from "@/components/FooterHours";
import { mapEmbedUrl } from "@/lib/site";

const ELEVATE_URL = "https://elevatedigitalstudios.net/";

function ChevronLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "focus-ring group flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white",
        className,
      )}
    >
      <span className="text-accent transition group-hover:translate-x-0.5" aria-hidden>
        ›
      </span>
      {children}
    </Link>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition hover:border-accent-blue/40 hover:text-white"
      aria-label={label}
    >
      {children}
    </a>
  );
}

export function Footer({ className }: { className?: string }) {
  const line = formatAddress(true);

  return (
    <footer className={cn("border-t border-white/10 bg-[#040405]", className)}>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-5 lg:col-span-4">
            <div>
              <p className="font-display text-xl font-bold uppercase tracking-tight text-white">{site.name}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.35em] text-accent-blue">
                Orlando, FL — Auto repair
              </p>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-500">
              {site.tagline} Locally focused, clear estimates, and repairs you can depend on.
            </p>
            <div className="flex flex-wrap items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2">
              <span className="text-amber-400" aria-hidden>
                ★★★★★
              </span>
              <span className="text-sm font-bold text-white">{site.curatedRating.toFixed(1)}</span>
              <span className="text-xs text-zinc-500">Google reviews</span>
            </div>
            <ul className="space-y-3 text-sm text-zinc-300">
              <li className="flex gap-2">
                <span className="text-accent" aria-hidden>
                  ✆
                </span>
                <a href={`tel:${site.phoneTel}`} className="font-semibold hover:text-accent-blue">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <span className="text-accent-blue" aria-hidden>
                  ⌖
                </span>
                <span>{line}</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent" aria-hidden>
                  ◷
                </span>
                <span>
                  {site.hours.weekdays}
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent-blue" aria-hidden>
                  ✉
                </span>
                <a href={`mailto:${site.email}`} className="break-all hover:text-accent-blue">
                  {site.email}
                </a>
              </li>
            </ul>
            <div className="flex gap-2">
              <SocialIcon href={site.social.facebook} label="Facebook">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M22 12a10 10 0 1 0-11.5 9.95v-7.05H7.9V12h2.65V9.8c0-2.6 1.55-4.05 3.94-4.05 1.14 0 2.33.2 2.33.2v2.55h-1.3c-1.3 0-1.7.8-1.7 1.63V12h2.88l-.46 2.9h-2.42v7.05A10 10 0 0 0 22 12Z" />
                </svg>
              </SocialIcon>
              <SocialIcon href={site.social.instagram} label="Instagram">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5ZM18 6.3a1.2 1.2 0 1 1-1.2 1.2 1.2 1.2 0 0 1 1.2-1.2Zm-6 2.7A2.8 2.8 0 1 0 14.8 13 2.8 2.8 0 0 0 12 9Z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="border-b border-accent-blue/30 pb-2 text-xs font-bold uppercase tracking-[0.25em] text-accent-blue">
              Services
            </p>
            <ul className="mt-4 grid gap-x-6 gap-y-1 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <ChevronLink href={`/services/${s.slug}`}>{s.title}</ChevronLink>
                </li>
              ))}
              <li>
                <ChevronLink href="/services" className="font-semibold text-accent-blue">
                  View all services
                </ChevronLink>
              </li>
            </ul>
          </div>

          <div className="space-y-8 lg:col-span-3">
            <div className="overflow-hidden rounded-xl border border-white/10">
              <iframe title="Map" src={mapEmbedUrl} className="h-40 w-full grayscale-[30%]" loading="lazy" />
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="border-b border-accent-blue/30 pb-2 text-xs font-bold uppercase tracking-[0.25em] text-accent-blue">
              Quick links
            </p>
            <ul className="mt-4 grid gap-2">
              {[
                ["/", "Home"],
                ["/about", "About"],
                ["/services", "All services"],
                ["/service-areas", "Service areas"],
                ["/gallery", "Gallery"],
                ["/reviews", "Reviews"],
                ["/faq", "FAQ"],
                ["/contact", "Contact"],
              ].map(([href, label]) => (
                <li key={href}>
                  <ChevronLink href={href}>{label}</ChevronLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="border-b border-accent-blue/30 pb-2 text-xs font-bold uppercase tracking-[0.25em] text-accent-blue">
              Service areas
            </p>
            <ul className="mt-4 grid gap-2">
              {cities.map((c) => (
                <li key={c.slug}>
                  <ChevronLink href={`/service-areas/${c.slug}`}>
                    {c.name}, FL
                  </ChevronLink>
                </li>
              ))}
            </ul>
          </div>
          <FooterHours />
        </div>

        <a
          href={site.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring mt-8 inline-flex w-full items-center justify-center gap-2 border border-accent/40 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-accent/10 sm:w-auto sm:px-8"
        >
          <span aria-hidden>⌖</span>
          View on Google Maps
        </a>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link className="transition hover:text-zinc-300" href="/privacy">
              Privacy
            </Link>
            <Link className="transition hover:text-zinc-300" href="/terms">
              Terms
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-white/[0.06] pt-6 text-center">
          <p className="text-[11px] leading-relaxed tracking-wide text-zinc-500 sm:text-xs">
            Website Designed &amp; Powered by{" "}
            <a
              href={ELEVATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-400 underline decoration-white/15 underline-offset-4 transition hover:text-accent-blue hover:decoration-accent-blue/50"
            >
              Elevate Digital Studios
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
