import { ArrowDownRight, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/Button";
import { PhoneRepair } from "@/components/PhoneRepair";
import { AhujaLogo } from "@/components/Wordmark";
import { Reveal, RevealText } from "@/components/Motion";
import { links } from "@/lib/links";
import { business } from "@/config/business";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ivory pt-20">
      <div className="container-x relative z-10 grid flex-1 gap-8 pb-6 lg:grid-cols-12 lg:items-start lg:pt-10">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="t-eyebrow mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-bronze" /> Mobile repair · Ulhasnagar
            </p>
          </Reveal>
          <RevealText as="h1" className="t-hero text-slate" text="Your phone deserves a second life." delay={0.1} />
          <Reveal delay={0.5}>
            <p className="t-lead mt-6 max-w-md">
              Precision repair for iPhone and Android, done by hand under the microscope. Ulhasnagar&apos;s complete mobile shop.
            </p>
          </Reveal>
          <Reveal delay={0.65} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={links.whatsapp()} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden /> Enquire on WhatsApp
            </Button>
            <Button href={links.call} variant="secondary">
              <Phone size={18} aria-hidden /> Call the shop
            </Button>
          </Reveal>
        </div>

        <div className="relative z-10 -mb-4 flex justify-center lg:col-span-5 lg:justify-end lg:pt-4">
          <Reveal delay={0.35} y={60}>
            <PhoneRepair />
          </Reveal>
        </div>
      </div>

      {/* Mega wordmark — the brand as architecture */}
      <div className="relative -mt-[6vw] select-none lg:mt-2" aria-hidden>
        <div className="container-x">
          <AhujaLogo className="mb-1 h-auto w-full text-slate" />
        </div>
      </div>
      <div className="container-x relative z-10 flex items-center justify-between border-t border-slate/15 py-4 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-slate">
        <span>{business.tagline}</span>
        <span className="hidden items-center gap-2 sm:flex">
          Scroll <ArrowDownRight size={14} aria-hidden />
        </span>
      </div>
    </section>
  );
}
