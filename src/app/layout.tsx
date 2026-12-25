import type { Metadata, Viewport } from "next";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";
import { business } from "@/config/business";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["600", "700", "800"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

const title = "AHUJA MOBILES — Mobile repair specialists in Ulhasnagar";
const description =
  "AHUJA MOBILES — the complete mobile shop in Ulhasnagar. Specialist in computerised mobile repairing & spare parts, with a hands-on precision repair workshop. Maruti Complex, near Bharat Talkies.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_IN", siteName: business.name },
  keywords: ["mobile repair Ulhasnagar", "iPhone repair Ulhasnagar", "Ahuja Mobiles", "mobile spare parts", "mobile accessories"],
};

export const viewport: Viewport = { themeColor: "#F7F7F4", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobilePhoneRepairShop",
  name: business.name,
  telephone: business.phone.e164,
  address: {
    "@type": "PostalAddress",
    streetAddress: "10, Maruti Complex, Near Bharat Talkies",
    addressLocality: "Ulhasnagar",
    addressRegion: "Maharashtra",
    postalCode: "421003",
    addressCountry: "IN",
  },
  openingHours: "Tu-Su 11:00-21:00",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable} antialiased`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
