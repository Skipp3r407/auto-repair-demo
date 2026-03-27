"use client";

import { startTransition, useEffect, useLayoutEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

const STORAGE_KEY = "vocks-splash-dismissed";

function randomDurationMs(): number {
  return 3000 + Math.floor(Math.random() * 2001);
}

export function PageSplash() {
  const [mode, setMode] = useState<"off" | "on" | "exit">("off");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      /* private mode */
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ms = reduce ? 1000 : randomDurationMs();

    queueMicrotask(() => {
      document.body.dataset.splashLock = "1";
      document.body.style.overflow = "hidden";
      startTransition(() => setMode("on"));
      timerRef.current = setTimeout(() => {
        startTransition(() => setMode("exit"));
      }, ms);
    });

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    return () => {
      delete document.body.dataset.splashLock;
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (mode !== "exit") return;

    exitTimerRef.current = setTimeout(() => {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* ignore */
      }
      delete document.body.dataset.splashLock;
      document.body.style.overflow = "";
      startTransition(() => setMode("off"));
    }, 550);

    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, [mode]);

  if (mode === "off") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy={mode === "on"}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050506] transition-opacity duration-500 ease-out ${
        mode === "exit" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(225,29,72,0.12),transparent_50%),radial-gradient(ellipse_at_80%_80%,rgba(56,189,248,0.08),transparent_45%)]" />
      <div className="relative flex flex-col items-center px-6 text-center">
        <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          <span className="text-white">VOCKS</span>{" "}
          <span className="bg-gradient-to-r from-accent to-accent-blue bg-clip-text text-transparent">
            AUTO REPAIR
          </span>
        </p>
        <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Orlando, FL
        </p>
        <div className="mt-10 h-1 w-40 overflow-hidden rounded-full bg-white/[0.08]" aria-hidden>
          <div className="splash-indeterminate h-full w-1/3 rounded-full bg-gradient-to-r from-accent to-accent-blue" />
        </div>
        <p className="mt-6 text-xs text-zinc-500">Loading experience…</p>
      </div>
      <span className="sr-only">{site.name} is loading.</span>
    </div>
  );
}
