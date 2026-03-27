import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of the Vocks Auto Repair website and online inquiry forms.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Service"
        description={`Last updated: ${new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`}
      />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-8 text-zinc-400">
          <h2 className="font-display text-xl font-semibold text-white">Agreement</h2>
          <p>
            By using this website, you agree to these terms. If you do not agree, please discontinue use of the site.
          </p>
          <h2 className="font-display text-xl font-semibold text-white">Not a binding repair quote</h2>
          <p>
            Information on this website is for general guidance. Estimates require inspection. Pricing may change based on parts availability, additional findings, and manufacturer guidance.
          </p>
          <h2 className="font-display text-xl font-semibold text-white">Scheduling and communications</h2>
          <p>
            Submitting a contact form does not guarantee appointment availability. A team member will confirm details. For urgent safety concerns, call the shop directly.
          </p>
          <h2 className="font-display text-xl font-semibold text-white">Intellectual property</h2>
          <p>
            Site content, branding, and layout are owned by {site.legalName} unless otherwise noted. You may not copy or reuse materials without permission.
          </p>
          <h2 className="font-display text-xl font-semibold text-white">Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, {site.legalName} is not liable for indirect or consequential damages arising from use of this website or reliance on its content.
          </p>
          <h2 className="font-display text-xl font-semibold text-white">Links</h2>
          <p>We may link to third-party sites (such as maps or reviews). We are not responsible for third-party content or policies.</p>
          <h2 className="font-display text-xl font-semibold text-white">Changes</h2>
          <p>We may revise these terms from time to time. Continued use after changes constitutes acceptance.</p>
          <h2 className="font-display text-xl font-semibold text-white">Contact</h2>
          <p>
            Questions about these terms? Email {site.email} or call {site.phone}.
          </p>
        </div>
      </div>
    </>
  );
}
