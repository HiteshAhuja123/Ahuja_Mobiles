import { Photo } from "@/components/Photo";
import { Reveal, RevealText } from "@/components/Motion";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { ScrollMask } from "@/components/ScrollMask";
import { assets } from "@/data/assets";
import { services, accessories } from "@/data/services";
import { business } from "@/config/business";

export function About() {
  return (
    <section id="about" className="bg-white py-24 lg:py-40">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><p className="t-eyebrow mb-5">Introducing AHUJA</p></Reveal>
          <Reveal delay={0.1}>
            <Photo
              file={assets.shop.counter.file}
              alt={assets.shop.counter.alt}
              className="aspect-[4/3] rounded-[1.25rem] lg:rounded-[1.5rem]"
              sizes="(min-width:1024px) 40vw, 100vw"
              position="top"
            />
          </Reveal>
          <Reveal delay={0.2} className="mt-4">
            <Photo
              file={assets.brand.card.file}
              alt={assets.brand.card.alt}
              className="aspect-[3/2] rounded-[1.25rem] border border-slate/10 lg:rounded-[1.5rem]"
              sizes="(min-width:1024px) 40vw, 100vw"
            />
          </Reveal>
        </div>
        <div className="flex flex-col justify-end lg:col-span-7 lg:pb-4">
          <RevealText
            className="t-h2 text-slate"
            text="An established repair specialist, with a counter you can walk up to."
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Reveal delay={0.1}>
              <p className="t-lead">
                AHUJA MOBILES is a customer-facing repair business at Maruti Complex in Ulhasnagar — a real shop, a real workbench and a person to talk to about your phone.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="t-lead">
                Specialists in computerised repairing and spare parts, handling everything from displays and batteries to precision board-level work.
              </p>
            </Reveal>
          </div>
          {business.experience.confirmed && (
            <Reveal delay={0.3}>
              <p className="mt-10 font-display text-2xl font-bold tracking-tight text-slate sm:text-3xl">
                {business.experience.label}
              </p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="repairs" className="bg-ivory py-24 lg:py-40">
      <div className="container-x">
        <div className="mb-14 grid gap-6 lg:mb-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal><p className="t-eyebrow mb-5">Repair services</p></Reveal>
            <RevealText className="t-h2 text-slate" text="What we repair, and how we look at it." />
          </div>
          <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="t-lead">Broad categories, not a promise for every model. Message us your phone and the problem and we will tell you honestly.</p>
          </Reveal>
        </div>
        <ServiceShowcase items={services} />
      </div>
    </section>
  );
}

export function Workshop() {
  const points = [
    ["Microscope-assisted", "Faults are inspected at magnification, not guessed at."],
    ["Soldering equipment", "Component-level work on boards and connectors."],
    ["Hot-air rework", "Controlled heat for precision rework."],
  ];
  return (
    <section id="workshop" className="relative bg-slate py-24 text-ivory lg:py-40">
      <div className="container-x">
        <Reveal><p className="t-eyebrow !text-bronze mb-5">Technical repair expertise</p></Reveal>
        <RevealText className="t-h2 max-w-4xl" text="Beyond the screen. Into the details." />
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl text-[clamp(1.05rem,1.5vw,1.25rem)] leading-relaxed text-ivory/70">
            Mobile repair takes more than replacement parts. It takes experience, precision and an understanding of the technology beneath the surface.
          </p>
        </Reveal>

        <ScrollMask className="mt-14 lg:mt-20">
          <Photo
            file={assets.workshop.workstation.file}
            alt={assets.workshop.workstation.alt}
            className="aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/9]"
            sizes="100vw"
          />
        </ScrollMask>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-12">
          <Photo file={assets.workshop.microscope.file} alt={assets.workshop.microscope.alt} className="aspect-[4/3] rounded-2xl lg:col-span-4 lg:aspect-[3/4]" sizes="(min-width:1024px) 33vw, 100vw" />
          <Photo file={assets.workshop.workbench.file} alt={assets.workshop.workbench.alt} className="aspect-[4/3] rounded-2xl lg:col-span-4 lg:mt-16 lg:aspect-[3/4]" sizes="(min-width:1024px) 33vw, 100vw" />
          <ul className="flex flex-col justify-end sm:col-span-2 lg:col-span-4">
            {points.map(([t, d], i) => (
              <li key={t} className="border-t border-ivory/15 py-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-bold text-bronze">0{i + 1}</span>
                  <h3 className="font-display text-xl font-bold tracking-tight">{t}</h3>
                </div>
                <p className="mt-1.5 pl-7 text-sm leading-relaxed text-ivory/65">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Store() {
  const s = assets.shop;
  return (
    <section id="store" className="bg-paper py-24 lg:py-40">
      <div className="container-x">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <Reveal><p className="t-eyebrow mb-5">The AHUJA store</p></Reveal>
            <RevealText className="t-h2 text-slate" text="A real shop. Come in and see." />
          </div>
          <Reveal delay={0.2}><p className="t-lead max-w-sm">Maruti Complex, near Bharat Talkies. Counter, shelves and glass cabinets, in person.</p></Reveal>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12 lg:grid-rows-2">
          <Photo file={s.teamCounter.file} alt={s.teamCounter.alt} className="col-span-2 aspect-[4/3] rounded-2xl lg:col-span-7 lg:row-span-2 lg:aspect-auto lg:min-h-[34rem]" sizes="(min-width:1024px) 58vw, 100vw" position="center" />
          <Photo file={s.interior.file} alt={s.interior.alt} className="aspect-square rounded-2xl lg:col-span-5 lg:aspect-auto" sizes="(min-width:1024px) 40vw, 50vw" />
          <Photo file={assets.accessories.covers.file} alt={assets.accessories.covers.alt} className="aspect-square rounded-2xl lg:col-span-5 lg:aspect-auto" sizes="(min-width:1024px) 40vw, 50vw" />
        </div>
      </div>
    </section>
  );
}

export function Accessories() {
  const row = [...accessories, ...accessories];
  return (
    <section aria-labelledby="acc-h" className="overflow-hidden bg-ivory py-20 lg:py-32">
      <div className="container-x mb-10 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <Reveal><p className="t-eyebrow mb-5">Also in store</p></Reveal>
          <RevealText as="h2" className="t-h2 text-slate" text="Accessories, kept simple." />
        </div>
        <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
          <p className="t-lead">A secondary offering beside the workbench. Stock changes, so ask on WhatsApp before you visit.</p>
        </Reveal>
      </div>
      <div className="marquee border-y border-slate/15 py-6" role="list" aria-label="Accessory categories">
        <div className="marquee-track flex items-center gap-10" aria-hidden="true">
          {row.map((a, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              <span className={`font-display text-[clamp(2.5rem,7vw,6rem)] font-extrabold tracking-[-0.05em] ${i % 2 ? "outline-text" : "text-slate"}`}>{a.label}</span>
              <span className="size-2.5 rounded-full bg-bronze" />
            </span>
          ))}
        </div>
        <ul className="sr-only">{accessories.map((a) => <li key={a.id}>{a.label}</li>)}</ul>
      </div>
      <div className="container-x mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
        <Photo file={assets.accessories.shelves.file} alt={assets.accessories.shelves.alt} className="aspect-[4/3] rounded-2xl lg:col-span-7" sizes="(min-width:1024px) 58vw, 50vw" />
        <Photo file={assets.accessories.covers.file} alt={assets.accessories.covers.alt} className="aspect-[4/3] rounded-2xl lg:col-span-5" sizes="(min-width:1024px) 40vw, 50vw" />
      </div>
    </section>
  );
}
