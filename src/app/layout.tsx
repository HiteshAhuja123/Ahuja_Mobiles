import type { Metadata, Viewport } from "next";
import { Sora, Manrope } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import "./globals.css";
import { business } from "@/config/business";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["600", "700", "800"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  applicationName: business.name,
  title: {
    default: "Mobile Repair Shop in Ulhasnagar | AHUJA MOBILES",
    template: "%s | AHUJA MOBILES",
  },
  description:
    "Mobile repair shop in Ulhasnagar since 2005. iPhone and Android repair: displays, batteries, charging ports, motherboards. Near Bharat Talkies.",
  openGraph: { type: "website", locale: "en_IN", siteName: business.name },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#F7F7F4", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sora.variable} ${manrope.variable} antialiased`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
