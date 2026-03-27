"use client";

import { cn } from "@/lib/cn";

export function ChatbotLauncher({
  open,
  onClick,
  className,
}: {
  open: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-end gap-1", className)}>
      <span className="hidden max-w-[10rem] text-right text-[10px] font-semibold uppercase tracking-wider text-zinc-500 sm:block">
        Ask Vocks
      </span>
      <button
        type="button"
        onClick={onClick}
        aria-expanded={open}
        aria-controls={open ? "vocks-chatbot-panel" : undefined}
        className={cn(
          "focus-ring relative flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-[#1a1a1d] to-[#0a0a0c] text-accent shadow-[0_8px_40px_rgba(0,0,0,0.65),0_0_0_1px_rgba(225,29,72,0.12)] transition-all duration-300",
          "hover:scale-[1.05] hover:border-accent/40 hover:shadow-[0_12px_48px_rgba(225,29,72,0.2)]",
          "active:scale-[0.98]",
          open && "ring-2 ring-accent/50",
        )}
      >
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
        {!open ? (
          <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-accent shadow-sm ring-2 ring-[#0a0a0c]" />
        ) : null}
        <span className="sr-only">{open ? "Close chat assistant" : "Open chat assistant"}</span>
      </button>
    </div>
  );
}
