import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { services } from "@/lib/services";
import { ServiceCard } from "@/components/ServiceCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Auto Repair Services Orlando",
  description:
    "Full-service auto repair in Orlando, FL: engine repair, diagnostics, oil changes, brakes, A/C, batteries, electrical, and suspension & steering. Vocks Auto Repair.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Maintenance and repair—under one roof"
        description="From routine maintenance to complex diagnostics, we focus on safety, longevity, and budget-conscious options."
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
