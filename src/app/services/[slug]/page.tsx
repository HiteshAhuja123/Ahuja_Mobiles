import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { Header, MobileActionBar } from "@/components/Header";
import { Button } from "@/components/Button";
import { Footer } from "@/sections/Closing";
import { business } from "@/config/business";
import { processSteps } from "@/data/services";
import { getServicePage, servicePages } from "@/data/servicePages";
import { links } from "@/lib/links";
import { abs, ldJson, servicePageGraph, servicePath } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  const url = servicePath(page.slug);
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: page.metaTitle,
      description: page.metaDescription,
      images: [{ url: abs(`/images/${page.image.file}`), alt: page.image.alt }],
    },
  };
}

export default async function ServicePageRoute({ params }: Props) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();
  const related = page.related.map((r) => getServicePage(r)).filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(servicePageGraph(page)) }} />
      <Header />
      <main className="bg-ivory pt-24">
        <article className="container-x pb-20 lg:pb-32">
          <nav aria-label="Breadcrumb" className="pt-4 text-xs font-bold uppercase tracking-[0.16em] text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-slate">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/#repairs" className="hover:text-slate">Repair services</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-slate">{page.title}</li>
            </ol>
          </nav>

          <header className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="t-eyebrow mb-5">Mobile repair · Ulhasnagar · Est. {business.establishedYear}</p>
              <h1 className="t-hero text-slate">{page.title}</h1>
              <p className="t-lead mt-6 max-w-xl">{page.intro}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={links.whatsapp(page.whatsappMessage)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={18} aria-hidden /> Enquire on WhatsApp
                </Button>
                <Button href={links.call} variant="secondary">
                  <Phone size={18} aria-hidden /> {business.phone.display}
                </Button>
              </div>
            </div>
            <figure className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-mist">
                <Image
                  src={`/images/${page.image.file}`}
                  alt={page.image.alt}
                  fill
                  priority
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-muted">{page.image.caption}</figcaption>
            </figure>
          </header>

          <div className="mt-20 grid gap-16 lg:mt-28 lg:grid-cols-12">
            <section aria-labelledby="problems" className="lg:col-span-6">
              <h2 id="problems" className="t-h3 text-slate">Common problems we see</h2>
              <ul className="mt-6 divide-y divide-slate/12 border-y border-slate/12">
                {page.problems.map((p) => (
                  <li key={p} className="py-4 text-[1.02rem] leading-snug text-slate">{p}</li>
                ))}
              </ul>
              <h2 className="t-h3 mt-12 text-slate">Which phones</h2>
              <p className="mt-4 leading-relaxed text-muted">{page.devices}</p>
            </section>

            <section aria-labelledby="process-h" className="lg:col-span-6">
              <h2 id="process-h" className="t-h3 text-slate">How the repair works</h2>
              <p className="mt-4 leading-relaxed text-muted">{page.approach}</p>
              <ol className="mt-6 space-y-3">
                {processSteps.map((s, i) => (
                  <li key={s.title} className="flex gap-4 rounded-2xl bg-white p-4">
                    <span className="font-display text-2xl font-extrabold leading-none text-bronze">{i + 1}</span>
                    <div>
                      <h3 className="font-display text-base font-bold text-slate">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <section aria-labelledby="faq-h" className="mt-20 lg:mt-28">
            <h2 id="faq-h" className="t-h2 text-slate">Questions, answered</h2>
            <div className="mt-8 divide-y divide-slate/15 border-y border-slate/15">
              {page.faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold tracking-tight text-slate">
                    <h3 className="text-lg">{f.q}</h3>
                    <span aria-hidden className="text-2xl text-bronze-deep transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-2xl leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section aria-labelledby="visit-h" className="mt-20 grid gap-4 lg:mt-28 lg:grid-cols-12">
            <div className="rounded-[1.5rem] bg-slate p-7 text-ivory sm:p-10 lg:col-span-7">
              <h2 id="visit-h" className="font-display text-2xl font-bold tracking-tight">Visit AHUJA MOBILES</h2>
              <address className="mt-5 not-italic">
                <p className="flex items-start gap-3 text-lg leading-snug">
                  <MapPin size={20} className="mt-1 shrink-0 text-bronze" aria-hidden />
                  <span>{business.address.line1},<br />{business.address.line2}</span>
                </p>
                <p className="mt-4 text-ivory/80">Open {business.hours.open} – {business.hours.close}, Tuesday to Sunday. Closed {business.hours.closedDay}.</p>
              </address>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <Button href={links.whatsapp(page.whatsappMessage)} target="_blank" rel="noopener noreferrer" variant="light"><MessageCircle size={18} aria-hidden /> WhatsApp</Button>
                <Button href={links.call} variant="bronze"><Phone size={18} aria-hidden /> Call</Button>
                <Button href={links.directions} target="_blank" rel="noopener noreferrer" variant="light"><MapPin size={18} aria-hidden /> Directions</Button>
              </div>
            </div>
            <div className="rounded-[1.5rem] bg-white p-7 sm:p-10 lg:col-span-5">
              <h2 className="font-display text-xl font-bold tracking-tight text-slate">Related repairs</h2>
              <ul className="mt-4 divide-y divide-slate/10">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={servicePath(r.slug)} className="flex min-h-12 items-center justify-between gap-3 py-3 font-semibold text-slate hover:text-bronze-deep">
                      {r.title} <ArrowUpRight size={16} aria-hidden />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/" className="flex min-h-12 items-center justify-between gap-3 py-3 font-semibold text-slate hover:text-bronze-deep">
                    AHUJA MOBILES home <ArrowUpRight size={16} aria-hidden />
                  </Link>
                </li>
              </ul>
            </div>
          </section>
        </article>
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
