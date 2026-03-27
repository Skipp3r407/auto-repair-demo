import Link from "next/link";
import { faqItems, faqPreviewSlugs } from "@/lib/faq";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ScrollReveal } from "@/components/ScrollReveal";

export function FAQPreview() {
  const items = faqPreviewSlugs.map((i) => faqItems[i]).filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Auto repair FAQs
            </h2>
            <p className="mt-3 max-w-xl text-zinc-400">
              Real answers on brakes, oil changes, diagnostics, A/C, and electrical—before you book
              service in Orlando or Conway.
            </p>
          </div>
          <Link
            href="/faq"
            className="focus-ring inline-flex items-center justify-center rounded-md border border-white/15 px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-accent-blue/50"
          >
            Full FAQ
          </Link>
        </ScrollReveal>
        <div className="mt-10 max-w-3xl">
          <FAQAccordion items={items} />
        </div>
      </div>
    </section>
  );
}
