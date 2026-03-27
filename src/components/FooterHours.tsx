"use client";

import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

export function FooterHours() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-blue">Hours</p>
      <ul className="mt-4 space-y-2 border-t border-white/10 pt-3 text-sm">
        {site.hoursTable.map((row) => {
          const active = row.day === today;
          return (
            <li
              key={row.day}
              className={cn(
                "flex justify-between gap-3 border-b border-white/[0.06] pb-2 last:border-0",
                active && "rounded-md bg-white/[0.04] px-2 py-1.5 -mx-1",
              )}
            >
              <span className={cn(active ? "font-semibold text-accent-blue" : "text-zinc-500")}>
                {row.day.slice(0, 3)}
              </span>
              <span className={cn("text-right", active ? "font-semibold text-white" : "text-zinc-400")}>
                {row.hours}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
