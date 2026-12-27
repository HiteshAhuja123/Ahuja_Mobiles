import { MessageCircle, Phone, MapPin, Clock } from "lucide-react";
import { Reveal, RevealText } from "@/components/Motion";
import { Button } from "@/components/Button";
import { Wordmark } from "@/components/Wordmark";
import { Photo } from "@/components/Photo";
import { assets } from "@/data/assets";
import Link from "next/link";
import { processSteps, navigation } from "@/data/services";
import { servicePages } from "@/data/servicePages";
import { links } from "@/lib/links";
import { business } from "@/config/business";

export function Trust() {
  const facts = [
    ["Computerised repairing", "Our stated specialism, alongside spare parts."],
    ["Hands-on workshop", "Real bench, microscope, soldering and hot-air rework."],
    ["A shop, not a listing", "Maruti Complex, Ulhasnagar — walk in any day but Monday."],
  ];
  return (
    <section className="bg-white py-24 lg:py-40">
      <div className="container-x">
        <Reveal><p className="t-eyebrow mb-5">Experience &amp; trust</p></Reveal>
        <RevealText className="t-h2 max-w-5xl text-slate" text="Built on experience. Trusted through repairs." />
        <div className="mt-14 grid gap-0 border-t border-slate/15 lg:mt-20 lg:grid-cols-3">
          {facts.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="border-b border-slate/15 py-8 lg:border-b-0 lg:border-r lg:py-10 lg:pr-8 lg:pl-8 first:lg:pl-0 last:lg:border-r-0">
              <h3 className="t-h3 text-slate">{t}</h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{d}</p>
            </Reveal>
          ))}
        </div>
        {business.experience.confirmed && (
          <p className="mt-10 font-display text-3xl font-bold text-slate">{business.experience.label}</p>
        )}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="bg-ivory py-24 lg:py-40">
      <div className="container-x">
        <Reveal><p className="t-eyebrow mb-5">How it works</p></Reveal>
        <RevealText className="t-h2 max-w-3xl text-slate" text="Getting your phone repaired, simply." />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-slate/15 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <li key={s.title} className="bg-ivory p-7 lg:min-h-[20rem] lg:p-8">
              <Reveal delay={i * 0.08} className="flex h-full flex-col justify-between gap-10">
                <span className="font-display text-7xl font-extrabold leading-none tracking-[-0.07em] text-bronze/80 lg:text-8xl">{i + 1}</span>
                <div>
                  <h3 className="t-h3 text-slate">{s.title}</h3>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{s.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="bg-paper py-24 lg:py-40">
      <div className="container-x">
        <Reveal><p className="t-eyebrow mb-5">Location &amp; contact</p></Reveal>
        <RevealText className="t-h2 text-slate" text="Message us. Call us. Or just walk in." />
        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-12">
          <div className="rounded-[1.5rem] bg-slate p-7 text-ivory sm:p-10 lg:col-span-7">
            <Wordmark tone="light" size="md" />
            <p className="mt-8 flex items-start gap-3 text-lg leading-snug">
              <MapPin className="mt-1 shrink-0 text-bronze" size={20} aria-hidden />
              <span>{business.address.line1},<br />{business.address.line2}</span>
            </p>
            <p className="mt-5 flex items-center gap-3 text-lg">
              <Phone className="shrink-0 text-bronze" size={20} aria-hidden />
              <a href={links.call} className="font-bold underline-offset-4 hover:underline">{business.phone.display}</a>
              <span className="text-sm text-ivory/60">· {business.contactPerson}</span>
            </p>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <Button href={links.whatsapp()} target="_blank" rel="noopener noreferrer" variant="light"><MessageCircle size={18} aria-hidden /> WhatsApp</Button>
              <Button href={links.call} variant="bronze"><Phone size={18} aria-hidden /> Call</Button>
              <Button href={links.directions} target="_blank" rel="noopener noreferrer" variant="light"><MapPin size={18} aria-hidden /> Directions</Button>
            </div>
          </div>
          <div className="rounded-[1.5rem] bg-white p-7 sm:p-10 lg:col-span-5">
            <p className="flex items-center gap-3 font-display text-xl font-bold text-slate"><Clock size={20} className="text-bronze-deep" aria-hidden /> Opening hours</p>
            <dl className="mt-6 divide-y divide-slate/10">
              {business.hours.schedule.map((h) => (
                <div key={h.day} className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-semibold text-slate">{h.day}</dt>
                  <dd className={`whitespace-nowrap font-display text-base font-bold tracking-tight sm:text-lg ${h.time === "Closed" ? "text-bronze-deep" : "text-slate"}`}>{h.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-muted">Weekly holiday: {business.hours.closedDay}.</p>
            <div className="mt-6 overflow-hidden rounded-xl border border-slate/10">
              <Photo
                file={assets.brand.card.file}
                alt={assets.brand.card.alt}
                className="aspect-[3/2] w-full"
                sizes="(min-width:1024px) 38vw, 100vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink pb-28 pt-20 text-ivory sm:pb-12">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Wordmark tone="light" size="lg" />
          <p className="mt-6 max-w-sm leading-relaxed text-ivory/65">
            {business.tagline} {business.positioning} Mobile repair, spare parts and accessories in Ulhasnagar.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 lg:col-span-7 lg:grid-cols-3">
          <div>
            <h3 className="t-eyebrow !text-bronze mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm font-semibold text-ivory/80">
              {navigation.map((n) => <li key={n.href}><a className="hover:text-white" href={n.href}>{n.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h3 className="t-eyebrow !text-bronze mb-4">Repairs</h3>
            <ul className="space-y-2.5 text-sm font-semibold text-ivory/80">
              {servicePages.map((s) => <li key={s.slug}><Link className="hover:text-white" href={`/services/${s.slug}`}>{s.title}</Link></li>)}
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <h3 className="t-eyebrow !text-bronze mb-4">Visit</h3>
            <address className="space-y-2.5 text-sm font-semibold not-italic text-ivory/80">
              <p>{business.address.line1},<br />{business.address.line2}</p>
              <p><a className="hover:text-white" href={links.call}>{business.phone.display}</a></p>
              <p>11 AM – 9 PM<br />Closed {business.hours.closedDay}</p>
            </address>
          </div>
        </nav>
      </div>
      <div className="container-x mt-16 flex flex-col justify-between gap-2 border-t border-ivory/10 pt-6 text-xs text-ivory/50 sm:flex-row">
        <p>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
        <p>Ulhasnagar, Maharashtra</p>
      </div>
    </footer>
  );
}
