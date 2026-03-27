"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { cn } from "@/lib/cn";

const serviceOptions = [
  { value: "", label: "Select a service…" },
  ...services.map((s) => ({ value: s.title, label: s.title })),
  { value: "Other", label: "Other / not sure" },
];

export function ContactForm({
  id,
  variant = "default",
}: {
  id?: string;
  variant?: "default" | "premium";
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      service: String(fd.get("service") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setStatus("error");
        setError(json.error ?? "Something went wrong. Please call the shop.");
        return;
      }
      setStatus("success");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
      setError("Network error. Please call the shop.");
    }
  }

  const labelClass =
    variant === "premium"
      ? "text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500"
      : "font-medium text-zinc-200";
  const fieldClass =
    "focus-ring w-full rounded-lg border border-white/10 bg-[#09090b] px-3 py-2.5 text-fg placeholder:text-zinc-600";

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      className={cn(
        "grid gap-4 bg-white/[0.02] p-5 sm:p-8",
        variant === "premium"
          ? "rounded-none border border-white/10 border-t-4 border-t-accent shadow-[0_24px_80px_rgba(0,0,0,0.35)] sm:rounded-xl"
          : "rounded-2xl border border-white/[0.08]",
      )}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          <span className={labelClass}>
            Full name
            <span className="text-accent"> *</span>
          </span>
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={variant === "premium" ? "Your name" : ""}
            className={fieldClass}
          />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className={labelClass}>Phone number</span>
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder={variant === "premium" ? "(407) 000-0000" : ""}
            className={fieldClass}
          />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm">
        <span className={labelClass}>
          Email address
          <span className="text-accent"> *</span>
        </span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={variant === "premium" ? "you@email.com" : ""}
          className={fieldClass}
        />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span className={labelClass}>Service needed</span>
        <div className="relative">
          <select name="service" className={cn(fieldClass, "appearance-none pr-10")} defaultValue="">
            {serviceOptions.map((o) => (
              <option key={o.value || "empty"} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-accent" aria-hidden>
            ▼
          </span>
        </div>
      </label>
      <label className="grid gap-1.5 text-sm">
        <span className={labelClass}>
          Message
          <span className="text-accent"> *</span>
        </span>
        <textarea name="message" required rows={5} placeholder="" className={fieldClass} />
      </label>

      {status === "success" ? (
        <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          Thanks—your message is on its way. We will respond shortly during business hours.
        </p>
      ) : null}
      {status === "error" && error ? (
        <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn(
          "focus-ring inline-flex h-14 items-center justify-center gap-2 rounded-md text-sm font-bold uppercase tracking-wide disabled:opacity-60",
          variant === "premium"
            ? "bg-white text-zinc-900 transition hover:bg-zinc-100"
            : "btn-primary font-semibold text-white",
        )}
      >
        {variant === "premium" ? (
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
        {status === "submitting" ? "Sending…" : variant === "premium" ? "Send message" : "Send message"}
      </button>
      {variant === "premium" ? (
        <p className="text-center text-xs text-zinc-600">
          We never share your information. Expect a same-day response when possible.
        </p>
      ) : (
        <p className="text-xs text-zinc-500">
          For urgent issues, call <span className="text-zinc-300">{site.phone}</span>—web forms are monitored
          during business hours.
        </p>
      )}
    </form>
  );
}
