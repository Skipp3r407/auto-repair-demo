import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { services } from "@/lib/services";
import { ServiceCard } from "@/components/ServiceCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Auto Repair Services Orlando FL | Oil, Brakes, A/C & More",
  description:
    "Oil changes, brake repair, engine diagnostics, A/C, battery, electrical, and suspension service in Orlando & Conway. Clear estimates. Call Vocks Auto Repair at (407) 283-4273.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Auto repair services in Orlando & Conway"
        description="Every service below includes a clear explanation of what we do, why it matters, and what to watch for—so you can book with confidence. Call when you are ready."
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ScrollReveal key={s.slug} delay={i * 0.03}>
              <ServiceCard service={s} />
            </ScrollReveal>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <CTASection
          title="Not sure what you need?"
          subtitle="Describe the symptom—we will recommend the right starting point."
        />
      </div>
    </>
  );
}
