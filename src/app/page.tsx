import { Header, MobileActionBar } from "@/components/Header";
import { Hero } from "@/sections/Hero";
import { Campaign } from "@/sections/Campaign";
import { About, Services, Workshop, Store, Accessories } from "@/sections/Story";
import { LocalArea } from "@/sections/Local";
import { Trust, Process, Contact, Footer } from "@/sections/Closing";

export default function Home() {
  return (
    <>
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
