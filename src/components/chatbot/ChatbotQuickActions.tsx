"use client";

import { cn } from "@/lib/cn";

export function ChatbotQuickActions({
  actions,
  onPick,
  className,
}: {
  actions: { id: string; label: string }[];
  onPick: (id: string) => void;
  className?: string;
}) {
  if (!actions.length) return null;
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {actions.map((a) => (
        <button
          key={a.id}
          type="button"
          onClick={() => onPick(a.id)}
          className="focus-ring rounded-full border border-accent/35 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-rose-100 transition hover:bg-accent/20 hover:border-accent/55"
        >
          {a.label}
        </button>
      ))}
    </div>
  );
}
