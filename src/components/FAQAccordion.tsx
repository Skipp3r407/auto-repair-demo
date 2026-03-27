"use client";

import { useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { FaqItem } from "@/lib/faq";
import { cn } from "@/lib/cn";

export function FAQAccordion({ items }: { items: FaqItem[] }) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-white/[0.02]">
      {items.map((item, index) => {
        const id = `${baseId}-${index}`;
        const expanded = open === index;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                id={`${id}-btn`}
                aria-expanded={expanded}
                aria-controls={`${id}-panel`}
                className="focus-ring flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white sm:text-base"
                onClick={() => setOpen(expanded ? null : index)}
              >
                {item.question}
                <span
                  className={cn(
                    "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition",
                    expanded && "rotate-45 border-accent/40 text-accent",
                  )}
                  aria-hidden
                >
                  +
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {expanded ? (
                <motion.div
                  id={`${id}-panel`}
                  role="region"
                  aria-labelledby={`${id}-btn`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden will-change-[height,opacity]"
                >
                  <p className="border-t border-white/[0.06] px-5 py-4 text-sm leading-relaxed text-zinc-400">
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
