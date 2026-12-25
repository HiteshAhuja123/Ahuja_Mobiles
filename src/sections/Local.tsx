import { Reveal, RevealText } from "@/components/Motion";
import { business } from "@/config/business";

export const faqs = [
  {
    q: "Where is the AHUJA MOBILES repair shop?",
    a: "10, Maruti Complex, Near Bharat Talkies, Ulhasnagar 421003, Maharashtra. It is easy to reach from Kalyan, Ambernath, Badlapur, Vithalwadi and Shahad.",
  },
  {
    q: "What are the shop timings?",
    a: "11:00 AM to 9:00 PM, Tuesday to Sunday. The shop is closed on Monday.",
  },
  {
    q: "Do you repair iPhones and Android phones?",
    a: "Yes. We repair displays, batteries, charging ports and other hardware faults on iPhone and Android phones. Message us your model and the problem first, because availability depends on the model.",
  },
  {
    q: "How do I get a quote for my repair?",
    a: "Contact us on WhatsApp or call, or visit the shop. We assess the phone and discuss the repair with you before anything proceeds.",
  },
];

export function LocalArea() {
  return (
    <section id="area" className="bg-white py-24 lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><p className="t-eyebrow mb-5">Find us</p></Reveal>
          <RevealText className="t-h2 text-slate" text="Mobile repair shop in Ulhasnagar." />
          <Reveal delay={0.15}>
            <p className="t-lead mt-6">
              Our shop is at Maruti Complex, near Bharat Talkies. Easy to reach from nearby towns.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Nearby areas">
              {business.nearbyAreas.map((a) => (
                <li key={a} className="rounded-full bg-mist px-4 py-2 text-sm font-bold text-slate">{a}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <h3 className="sr-only">Frequently asked questions</h3>
          <dl className="divide-y divide-slate/15 border-y border-slate/15">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold tracking-tight text-slate">
                  <dt>{f.q}</dt>
                  <span aria-hidden className="text-2xl text-bronze-deep transition-transform group-open:rotate-45">+</span>
                </summary>
                <dd className="mt-3 max-w-xl leading-relaxed text-muted">{f.a}</dd>
              </details>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
