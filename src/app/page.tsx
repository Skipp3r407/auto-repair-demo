import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { WhyChoose } from "@/components/WhyChoose";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { ServiceAreasSection } from "@/components/sections/ServiceAreasSection";
import { FAQPreview } from "@/components/sections/FAQPreview";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { ContactSection } from "@/components/sections/ContactSection";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Auto Repair Orlando | Brake Repair & Oil Change | Mechanic",
  description:
    "Vocks Auto Repair—trusted mechanic in Orlando, FL. Brake repair, oil changes, diagnostics, A/C, and more. Serving Orlando & Conway near Commerce Dr. Call (407) 283-4273.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <WhyChoose />
      <GoogleReviewsSection />
      <AboutPreview />
      <ServiceAreasSection />
      <FAQPreview />
      <GalleryPreview />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <CTASection
          title="Need your car fixed today?"
          subtitle="Call for the soonest opening or send a message—we will get back to you quickly."
        />
      </div>
      <ContactSection />
    </>
  );
}
