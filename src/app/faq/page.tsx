import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FAQAccordion } from "@/components/FAQAccordion";
import { faqItems } from "@/lib/faq";
import { JsonLd, faqPageJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about repairs, estimates, appointments, and areas served—Vocks Auto Repair, Orlando FL.",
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
        <FAQAccordion items={faqItems} />
      </div>
    </>
  );
}
