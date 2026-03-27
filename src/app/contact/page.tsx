import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact & Hours",
  description:
    "Contact Vocks Auto Repair in Orlando—5660 Commerce Dr Suite 4. Call (407) 283-4273, email, hours, map, and secure form.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk with our service team"
        description="Call for faster availability, or send details through the form. For towing or sudden breakdowns, phone is always best."
      />
      <ContactSection showIntroBlock={false} formVariant="premium" />
    </>
  );
}
