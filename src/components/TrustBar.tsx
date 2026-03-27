import { ScrollReveal } from "@/components/ScrollReveal";

export function TrustBar() {
  const items = [
    { label: "Serving", value: "Orlando & Conway", sub: "Your neighborhood shop" },
    { label: "Team", value: "Experienced mechanics", sub: "Skilled, thorough work" },
    { label: "Vehicles", value: "All makes & models", sub: "Cars, trucks & SUVs" },
    { label: "Values", value: "Honest pricing", sub: "No surprise bills" },
    { label: "Speed", value: "Fast turnaround", sub: "We respect your time" },
  ];

  return (
    <section className="border-y border-white/[0.07] bg-[#0b0c0f]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {items.map((item) => (
              <div
                key={item.value}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-4 transition duration-300 hover:-translate-y-0.5 hover:border-accent/25 hover:shadow-[0_12px_40px_rgba(225,29,72,0.12)]"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                  {item.label}
                </p>
                <p className="font-display mt-2 text-base font-semibold leading-snug text-fg sm:text-lg">
                  {item.value}
                </p>
                <p className="text-xs text-zinc-400">{item.sub}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
