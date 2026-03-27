import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import { PageSplash } from "@/components/PageSplash";
import { JsonLd, localBusinessJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";

const fontDisplay = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const fontBody = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Auto Repair Orlando | Mechanic | Vocks Auto Repair",
    template: "%s | Vocks Auto Repair",
  },
  description:
    "Vocks Auto Repair in Orlando, FL—honest auto repair, brakes, oil changes, diagnostics, and A/C service. Serving Orlando & Conway. Call (407) 283-4273.",
  keywords: [
    "auto repair Orlando",
    "mechanic Orlando",
    "brake repair Orlando",
    "oil change Orlando",
    "car repair Orlando FL",
    "Conway auto repair",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-bg text-fg antialiased">
        <PageSplash />
        <JsonLd data={localBusinessJsonLd()} />
        <Header />
        <main className="flex-1 pb-[5.25rem] md:pb-0">{children}</main>
        <Footer />
        <MobileStickyCTA />
      </body>
    </html>
  );
}
