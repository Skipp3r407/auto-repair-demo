"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { findBestFaqMatch } from "@/lib/chatbot-match";
import {
  chatbotFaqItems,
  faqCategories,
  staticQuickReplies,
  welcomeQuickActions,
} from "@/lib/chatbot-faq";
import { site } from "@/lib/site";
import { ChatbotHeader } from "@/components/chatbot/ChatbotHeader";
import { ChatbotLauncher } from "@/components/chatbot/ChatbotLauncher";
import { ChatbotMessageList, type ChatMessage } from "@/components/chatbot/ChatbotMessageList";
import { ChatbotQuickActions } from "@/components/chatbot/ChatbotQuickActions";
import type { ChatbotFaqItem } from "@/lib/chatbot-types";

const WELCOME =
  "Hi! Welcome to Vocks Auto Repair. How can we help you today?";

function fallbackAnswer(): string {
  return `I'm sorry, I don't have that answer right now. Please call ${site.name} at ${site.phone} or use the contact form for more help.`;
}

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [browse, setBrowse] = useState<"off" | "categories" | "questions">("off");
  const [categoryId, setCategoryId] = useState<string | null>(null);

  const showQuickPicks =
    messages.length === 1 &&
    messages[0]?.role === "bot" &&
    messages[0]?.text === WELCOME;

  const questionsInCategory = useMemo(() => {
    if (!categoryId) return [];
    return chatbotFaqItems.filter((i) => i.category === categoryId);
  }, [categoryId]);

  const toggleOpen = () => {
    setOpen((prev) => {
      if (!prev) {
        queueMicrotask(() => {
          setMessages((m) => (m.length === 0 ? [{ id: uid(), role: "bot", text: WELCOME }] : m));
          setBrowse("off");
          setCategoryId(null);
        });
      }
      return !prev;
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const pushBot = (item: ChatbotFaqItem) => {
    setMessages((prev) => [
      ...prev,
      {
        id: uid(),
        role: "bot",
        text: item.answer,
        ctaType: item.ctaType,
      },
    ]);
  };

  const pushUser = (text: string) => {
    setMessages((prev) => [...prev, { id: uid(), role: "user", text }]);
  };

  const resolveQuick = (faqId?: string, staticKey?: string) => {
    if (staticKey && staticQuickReplies[staticKey]) {
      setMessages((prev) => [
        ...prev,
        { id: uid(), role: "bot", text: staticQuickReplies[staticKey] },
      ]);
      return;
    }
    if (faqId) {
      const item = chatbotFaqItems.find((f) => f.id === faqId);
      if (item) pushBot(item);
    }
  };

  const handleQuickPick = (actionId: string) => {
    const action = welcomeQuickActions.find((w) => w.id === actionId);
    if (!action) return;
    pushUser(action.label);
    if ("staticKey" in action) {
      resolveQuick(undefined, action.staticKey);
    } else {
      resolveQuick(action.faqId, undefined);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    pushUser(q);
    setInput("");
    const match = findBestFaqMatch(q, chatbotFaqItems);
    if (match) {
      setTimeout(() => pushBot(match), 80);
    } else {
      setTimeout(
        () =>
          setMessages((prev) => [
            ...prev,
            { id: uid(), role: "bot", text: fallbackAnswer(), ctaType: "call" },
          ]),
        80,
      );
    }
  };

  const pickFaqItem = (item: ChatbotFaqItem) => {
    pushUser(item.question);
    setBrowse("off");
    setCategoryId(null);
    setTimeout(() => pushBot(item), 80);
  };

  const welcomeActionButtons = useMemo(
    () => welcomeQuickActions.map((w) => ({ id: w.id, label: w.label })),
    [],
  );

  return (
    <div className="pointer-events-none flex flex-col items-end gap-3">
      <AnimatePresence>
        {open ? (
          <motion.div
            id="vocks-chatbot-panel"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="pointer-events-auto flex max-h-[min(560px,70vh)] w-[min(calc(100vw-2rem),400px)] flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0c0c0f] shadow-[0_24px_80px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.04)]"
          >
            <ChatbotHeader onClose={() => setOpen(false)} />
            <ChatbotMessageList messages={messages} />
            {showQuickPicks ? (
              <div className="border-t border-white/[0.06] bg-[#0a0a0c] px-4 py-3">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  Quick picks
                </p>
                <ChatbotQuickActions actions={welcomeActionButtons} onPick={handleQuickPick} />
              </div>
            ) : null}

            {browse === "categories" ? (
              <div className="max-h-40 overflow-y-auto border-t border-white/[0.06] bg-[#0a0a0c] px-3 py-2">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    Topics
                  </span>
                  <button
                    type="button"
                    className="text-xs font-semibold text-accent-blue hover:underline"
                    onClick={() => setBrowse("off")}
                  >
                    Close
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {faqCategories.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className="focus-ring rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:border-accent/30"
                      onClick={() => {
                        setCategoryId(c.id);
                        setBrowse("questions");
                      }}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {browse === "questions" && categoryId ? (
              <div className="max-h-44 overflow-y-auto border-t border-white/[0.06] bg-[#0a0a0c] px-3 py-2">
                <button
                  type="button"
                  className="mb-2 text-xs font-semibold text-accent-blue hover:underline"
                  onClick={() => {
                    setBrowse("categories");
                    setCategoryId(null);
                  }}
                >
                  ← All topics
                </button>
                <ul className="space-y-1">
                  {questionsInCategory.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className="focus-ring w-full rounded-lg px-2 py-1.5 text-left text-xs text-zinc-300 hover:bg-white/[0.05]"
                        onClick={() => pickFaqItem(item)}
                      >
                        {item.question}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="border-t border-white/[0.08] bg-[#101012] px-3 py-2">
              <button
                type="button"
                className="mb-2 text-xs font-semibold text-zinc-500 hover:text-accent-blue"
                onClick={() => setBrowse(browse === "off" ? "categories" : "off")}
              >
                {browse === "off" ? "Browse question topics" : "Hide topics"}
              </button>
              <form onSubmit={handleSubmit} className="flex gap-2">
                <label htmlFor="chatbot-input" className="sr-only">
                  Type your question
                </label>
                <input
                  id="chatbot-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything about service…"
                  className="focus-ring min-w-0 flex-1 rounded-xl border border-white/10 bg-[#161618] px-3 py-2.5 text-sm text-white placeholder:text-zinc-600"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  className="focus-ring shrink-0 rounded-xl bg-accent px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-white shadow-[0_4px_20px_rgba(225,29,72,0.35)] transition hover:brightness-110"
                >
                  Send
                </button>
              </form>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="pointer-events-auto">
        <ChatbotLauncher open={open} onClick={toggleOpen} />
      </div>
    </div>
  );
}
