import { ArrowDownRight, BatteryCharging, Cpu, MessageCircle, PlugZap, Smartphone, Wrench, Microscope } from "lucide-react";
import { Button } from "@/components/Button";
import { PhoneRepair } from "@/components/PhoneRepair";
import { AhujaLogo } from "@/components/Wordmark";
import { Reveal, RevealText } from "@/components/Motion";
import { links } from "@/lib/links";
import { business } from "@/config/business";

const quick = [
  { icon: Smartphone, label: "Display" },
  { icon: BatteryCharging, label: "Battery" },
  { icon: PlugZap, label: "Charging port" },
  { icon: Cpu, label: "Motherboard" },
  { icon: Microscope, label: "Micro-soldering" },
  { icon: Wrench, label: "iPhone & Android" },
];

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ivory pt-20">
      <div className="container-x relative z-10 grid flex-1 gap-8 pb-6 lg:grid-cols-12 lg:items-start lg:pt-10">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="t-eyebrow mb-5">
              Mobile repair · Ulhasnagar · Est. 2005
            </p>
          </Reveal>
          <RevealText as="h1" className="t-hero text-slate" text="Your Phone. Our Expertise." delay={0.1} />
          <Reveal delay={0.5}>
            <p className="t-lead mt-6 max-w-md">
              From cracked displays to complex hardware issues, discover professional mobile repair solutions at AHUJA MOBILES.
            </p>
          </Reveal>
          <Reveal delay={0.6} className="mt-7">
            <ul className="grid grid-cols-3 gap-2 sm:max-w-md" aria-label="Repairs we handle">
              {quick.map(({ icon: Icon, label }) => (
                <li key={label}>
                  <a
                    href="#repairs"
                    className="flex h-full min-h-[5.25rem] flex-col items-start justify-between gap-3 rounded-2xl border border-slate/12 bg-white/70 p-3 transition active:scale-[0.97] hover:border-slate/40 hover:bg-white"
                  >
                    <Icon size={20} strokeWidth={1.8} className="text-bronze-deep" aria-hidden />
                    <span className="text-[0.78rem] font-bold leading-tight tracking-tight text-slate">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.7} className="mt-8 hidden gap-3 sm:flex">
            <Button href="#repairs">
              Explore repairs <ArrowDownRight size={18} aria-hidden />
            </Button>
            <Button href={links.whatsapp()} target="_blank" rel="noopener noreferrer" variant="secondary">
              <MessageCircle size={18} aria-hidden /> WhatsApp enquiry
            </Button>
          </Reveal>
        </div>

        <div className="relative z-10 flex justify-center lg:col-span-5 lg:justify-end lg:pt-4">
          <Reveal delay={0.35} y={60}>
            <PhoneRepair />
          </Reveal>
        </div>
      </div>

      {/* Mega wordmark — the brand as architecture */}
      <div className="relative mt-6 select-none lg:mt-4" aria-hidden>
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
