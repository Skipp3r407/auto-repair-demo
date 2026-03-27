import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Vocks Auto Repair collects, uses, and protects information submitted through this website.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description={`Last updated: ${new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`}
      />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-8 text-zinc-400">
          <h2 className="font-display text-xl font-semibold text-white">Overview</h2>
          <p>
            {site.legalName} (“we,” “our,” “us”) respects your privacy. This policy explains how we
            handle information when you visit our website or submit forms that
            connect to our shop.
          </p>
          <h2 className="font-display text-xl font-semibold text-white">Information we collect</h2>
          <p>We may collect:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Contact details you provide (name, phone, email)</li>
            <li>Service requests and messages you send us</li>
            <li>Messages you include in contact forms</li>
            <li>Basic technical data from your browser (such as device type and general location from IP)</li>
          </ul>
          <h2 className="font-display text-xl font-semibold text-white">How we use information</h2>
          <p>We use submitted information to respond to inquiries, schedule service, and improve our customer experience. We do not sell your personal information.</p>
          <h2 className="font-display text-xl font-semibold text-white">Cookies and analytics</h2>
          <p>
            We may use cookies or similar technologies to measure site performance or remember basic preferences. You can control cookies through your browser settings.
          </p>
          <h2 className="font-display text-xl font-semibold text-white">Third-party services</h2>
          <p>
            If we integrate tools such as email delivery providers, maps, or review platforms, those vendors may process data under their own policies. We choose reputable providers and limit sharing to what is necessary.
          </p>
          <h2 className="font-display text-xl font-semibold text-white">Data retention</h2>
          <p>We retain communications as needed to provide service, maintain records, and meet legal requirements.</p>
          <h2 className="font-display text-xl font-semibold text-white">Your choices</h2>
          <p>You may request access, correction, or deletion of certain personal information where applicable. Contact us at {site.email} or call {site.phone}.</p>
          <h2 className="font-display text-xl font-semibold text-white">Updates</h2>
          <p>We may update this policy periodically. The “Last updated” date reflects the latest revision.</p>
          <h2 className="font-display text-xl font-semibold text-white">Contact</h2>
          <p>
            {site.legalName}
            <br />
            {site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}
            <br />
            {site.email}
          </p>
        </div>
      </div>
    </>
  );
}
