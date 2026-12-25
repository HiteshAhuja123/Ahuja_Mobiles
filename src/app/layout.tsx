import type { Metadata, Viewport } from "next";
import { Sora, Manrope } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import "./globals.css";
import { business } from "@/config/business";
import { faqs } from "@/sections/Local";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["600", "700", "800"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

const title = "Mobile Repair Shop in Ulhasnagar | iPhone & Android Repair | AHUJA MOBILES";
const description =
  "AHUJA MOBILES — the complete mobile shop in Ulhasnagar. Specialist in computerised mobile repairing & spare parts, with a hands-on precision repair workshop. Maruti Complex, near Bharat Talkies.";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  alternates: { canonical: "/" },
  title,
  description,
  openGraph: { url: business.siteUrl, title, description, type: "website", locale: "en_IN", siteName: business.name },
  keywords: ["mobile repair shop Ulhasnagar", "mobile repair Kalyan", "mobile repair Ambernath", "mobile repair Badlapur", "phone repair near me", "mobile display replacement Ulhasnagar", "mobile repair Ulhasnagar", "iPhone repair Ulhasnagar", "Ahuja Mobiles", "mobile spare parts", "mobile accessories"],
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
  url: business.siteUrl,
  areaServed: business.nearbyAreas.map((n) => ({ "@type": "City", name: n })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "11:00",
      closes: "21:00",
    },
  ],
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable} antialiased`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
