"use client";

import Link from "next/link";
import { site } from "@/lib/site";

export function MobileStickyCTA() {
  return (
    <div className="safe-area-pb fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-[#070708]/95 px-3 py-3 shadow-[0_-8px_32px_rgba(0,0,0,0.6)] backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-lg gap-2">
        <a
          href={`tel:${site.phoneTel}`}
          className="btn-primary focus-ring flex flex-[1.15] items-center justify-center rounded-lg py-3 text-xs font-bold tracking-wide text-white sm:text-sm"
        >
          CALL NOW
        </a>
        <Link
          href={site.bookUrl}
          className="focus-ring flex flex-1 items-center justify-center rounded-lg border border-white/15 py-3 text-xs font-bold tracking-wide text-fg sm:text-sm"
        >
          SCHEDULE
        </Link>
      </div>
    </div>
  );
}
