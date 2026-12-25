import { Header, MobileActionBar } from "@/components/Header";
import { Hero } from "@/sections/Hero";
import { About, Services, Workshop, Store, Accessories } from "@/sections/Story";
import { Trust, Process, Contact, Footer } from "@/sections/Closing";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Workshop />
        <Store />
        <Accessories />
        <Trust />
        <Process />
        <Contact />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
