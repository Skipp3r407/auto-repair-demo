import Link from "next/link";
import { site, formatAddress } from "@/lib/site";

function IconPhone({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 4h4l2 4-2 1.5c1 2 3.5 4.5 5.5 5.5L16 13l4 2v4a1 1 0 0 1-1.1 1C8.44 19 5 9.56 5 5.1A1 1 0 0 1 6 4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconPin({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s7-4.35 7-10a7 7 0 1 0-14 0c0 5.65 7 10 7 10Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="11" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function IconClock({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 8v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconCalendar({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 3v4M16 3v4M4 11h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function HeroInfoBar() {
  const line = formatAddress(true).toUpperCase();

  return (
    <div className="relative z-10 border-t border-white/10 bg-gradient-to-r from-zinc-900 via-zinc-950 to-[#0c0a0a]">
      <div className="mx-auto grid max-w-6xl divide-y divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        <a
          href={`tel:${site.phoneTel}`}
          className="focus-ring flex items-center justify-center gap-3 px-4 py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/5"
        >
          <IconPhone className="h-5 w-5 shrink-0 text-accent" />
          {site.phone}
        </a>
        <a
          href={site.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring flex items-center justify-center gap-3 px-4 py-4 text-center text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/5"
        >
          <IconPin className="h-5 w-5 shrink-0 text-accent-blue" />
          <span className="leading-snug">{line}</span>
        </a>
        <div className="flex items-center justify-center gap-3 px-4 py-4 text-center text-sm font-bold uppercase tracking-wide text-white">
          <IconClock className="h-5 w-5 shrink-0 text-accent" />
          <span className="leading-snug">
            {site.hours.weekdays}
            <span className="mt-1 block text-[11px] font-semibold normal-case tracking-normal text-zinc-400">
              {site.hours.saturday}
            </span>
          </span>
        </div>
        <Link
          href={site.bookUrl}
          className="focus-ring flex items-center justify-center gap-3 px-4 py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/5"
        >
          <IconCalendar className="h-5 w-5 shrink-0 text-accent-blue" />
          Schedule service
        </Link>
      </div>
    </div>
  );
}
