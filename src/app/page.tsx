import type { Metadata } from "next";
import { Header, MobileActionBar } from "@/components/Header";
import { homeFaqs } from "@/data/servicePages";
import { homeGraph, ldJson } from "@/lib/seo";
import { Hero } from "@/sections/Hero";
import { Campaign } from "@/sections/Campaign";
import { About, Services, Workshop, Store, Accessories } from "@/sections/Story";
import { LocalArea } from "@/sections/Local";
import { Trust, Process, Contact, Footer } from "@/sections/Closing";

export const metadata: Metadata = {
  title: { absolute: "Mobile Repair Shop in Ulhasnagar | AHUJA MOBILES" },
  description:
    "Mobile repair shop in Ulhasnagar since 2005. iPhone and Android repair: displays, batteries, charging ports, motherboards. Near Bharat Talkies.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "Mobile Repair Shop in Ulhasnagar | AHUJA MOBILES",
    description:
      "iPhone and Android repair in Ulhasnagar: displays, batteries, charging ports and motherboards. Maruti Complex, near Bharat Talkies.",
    images: [{ url: "/images/shop/counter.jpg", alt: "AHUJA MOBILES shop front in Ulhasnagar" }],
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(homeGraph(homeFaqs)) }} />
      <Header />
      <main>
        <Hero />
        <Campaign />
        <About />
        <Services />
        <Workshop />
        <Store />
        <Accessories />
        <Trust />
        <Process />
        <LocalArea />
        <Contact />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
