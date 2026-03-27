import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FAQAccordion } from "@/components/FAQAccordion";
import { faqItems } from "@/lib/faq";
import { JsonLd, faqPageJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "FAQ | Auto Repair Questions Orlando",
  description:
    "Answers about brakes, oil changes, diagnostics, engine repair, A/C, battery, electrical, and suspension—Vocks Auto Repair in Orlando, FL. Call (407) 283-4273.",
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(faqItems)} />
      <PageHeader
        eyebrow="FAQ"
        title="Straight answers—before you book"
        description="If you do not see your question here, call the shop. We would rather talk through it once than have you guess."
      />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          Auto repair FAQs
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          Straight answers on brakes, oil changes, check engine lights, A/C, batteries, diagnostics,
          and more—call{" "}
          <a href="tel:+14072834273" className="font-semibold text-accent-blue hover:text-sky-200">
            (407) 283-4273
          </a>{" "}
          or book when you are ready.
        </p>
        <div className="mt-10">
          <FAQAccordion items={faqItems} />
        </div>
      </div>
    </>
  );
}
