"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import type { ChatbotCtaType } from "@/lib/chatbot-types";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

export type ChatMessage = {
  id: string;
  role: "user" | "bot";
  text: string;
  ctaType?: ChatbotCtaType;
};

function CtaRow({ cta }: { cta: ChatbotCtaType }) {
  if (cta === "call") {
    return (
      <a
        href={`tel:${site.phoneTel}`}
        className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-accent px-3 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-[0_4px_20px_rgba(225,29,72,0.35)] transition hover:brightness-110"
      >
        Call now
      </a>
    );
  }
  if (cta === "contact") {
    return (
      <Link
        href="/contact"
        className="mt-2 inline-flex w-full items-center justify-center rounded-lg border border-accent/50 bg-accent/10 px-3 py-2 text-xs font-bold uppercase tracking-wide text-rose-100 transition hover:bg-accent/20"
      >
        Contact us
      </Link>
    );
  }
  return (
    <Link
      href={site.bookUrl}
      className="mt-2 inline-flex w-full items-center justify-center rounded-lg border border-accent-blue/40 bg-accent-blue/10 px-3 py-2 text-xs font-bold uppercase tracking-wide text-sky-100 transition hover:bg-accent-blue/20"
    >
      Schedule service
    </Link>
  );
}

export function ChatbotMessageList({ messages }: { messages: ChatMessage[] }) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  return (
    <div
      className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-3"
      role="log"
      aria-live="polite"
      aria-relevant="additions"
    >
      {messages.map((m) => (
        <div
          key={m.id}
          className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}
        >
          <div
            className={cn(
              "max-w-[92%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
              m.role === "user"
                ? "bg-accent/20 text-rose-50 ring-1 ring-accent/25"
                : "bg-white/[0.06] text-zinc-200 ring-1 ring-white/[0.06]",
            )}
          >
            <p className="whitespace-pre-wrap">{m.text}</p>
            {m.role === "bot" && m.ctaType ? <CtaRow cta={m.ctaType} /> : null}
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
