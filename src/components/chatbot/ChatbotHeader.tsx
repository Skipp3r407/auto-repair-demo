"use client";

export function ChatbotHeader({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex shrink-0 items-start justify-between gap-3 border-b border-white/[0.08] bg-[#101012] px-4 py-3">
      <div>
        <h2 className="font-display text-base font-semibold tracking-tight text-white">Vocks Auto Assistant</h2>
        <p className="mt-0.5 text-xs leading-snug text-zinc-500">
          Quick answers for repairs, service, and contact info
        </p>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="focus-ring -mr-1 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white/5 hover:text-white"
        aria-label="Close chat"
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
          <path strokeWidth="2" strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  );
}
