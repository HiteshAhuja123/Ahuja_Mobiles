"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Service } from "@/types";
import Link from "next/link";
import { links } from "@/lib/links";

/** Interactive service index: editorial list on the left, live detail panel on the right (accordion on mobile). */
export function ServiceShowcase({ items }: { items: Service[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ul className="lg:col-span-7">
        {items.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.id} className="border-t border-slate/15 last:border-b">
              <button
                onClick={() => setActive(i)}
                onMouseEnter={() => window.matchMedia("(hover:hover)").matches && setActive(i)}
                aria-expanded={on}
                aria-controls={`svc-${s.id}`}
                className="group flex w-full items-center gap-4 py-5 text-left sm:gap-6 sm:py-6"
              >
                <span className={`w-7 text-xs font-bold tabular-nums transition-colors ${on ? "text-bronze-deep" : "text-muted"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`flex-1 font-display text-[1.45rem] font-bold leading-tight tracking-[-0.03em] transition-all duration-500 sm:text-4xl ${
                    on ? "translate-x-2 text-slate" : "text-slate/45 group-hover:text-slate/80"
                  }`}
                >
                  {s.title}
                </span>
                <Plus
                  size={20}
                  aria-hidden
                  className={`shrink-0 text-slate transition-transform duration-500 lg:hidden ${on ? "rotate-45" : ""}`}
                />
              </button>
              {/* mobile accordion body */}
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    id={`svc-${s.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden lg:hidden"
                  >
                    <Detail s={s} />
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      <div className="relative hidden lg:col-span-5 lg:block">
        <div className="sticky top-28 overflow-hidden rounded-[1.75rem] bg-slate p-10 text-ivory">
          <span className="pointer-events-none absolute -right-4 -top-10 font-display text-[16rem] font-extrabold leading-none tracking-[-0.08em] text-ivory/[0.06]">
            {String(active + 1).padStart(2, "0")}
          </span>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="relative"
            >
              <p className="t-eyebrow !text-bronze">Repair</p>
              <h3 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em]">{current.title}</h3>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-ivory/75">{current.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {current.notes.map((n) => (
                  <li key={n} className="rounded-full border border-ivory/20 px-3.5 py-1.5 text-xs font-semibold text-ivory/85">{n}</li>
                ))}
              </ul>
              <a
                href={links.whatsapp(current.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-ivory px-6 font-bold text-slate transition hover:bg-white"
              >
                Ask about this <ArrowUpRight size={18} aria-hidden />
              </a>
              {current.pageSlug && (
                <Link href={`/services/${current.pageSlug}`} className="ml-3 mt-10 inline-flex min-h-12 items-center text-sm font-bold text-ivory underline decoration-bronze decoration-2 underline-offset-4">
                  Read more
                </Link>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Detail({ s }: { s: Service }) {
  return (
    <div className="pb-6 pl-11 pr-1">
      <p className="text-[0.98rem] leading-relaxed text-muted">{s.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {s.notes.map((n) => (
          <li key={n} className="rounded-full bg-mist px-3 py-1.5 text-xs font-semibold text-slate">{n}</li>
        ))}
      </ul>
      <a
        href={links.whatsapp(s.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-slate underline decoration-bronze decoration-2 underline-offset-4"
      >
        Ask about this on WhatsApp <ArrowUpRight size={16} aria-hidden />
      </a>
      {s.pageSlug && (
        <Link href={`/services/${s.pageSlug}`} className="mt-1 flex min-h-11 items-center text-sm font-bold text-muted underline decoration-slate/30 underline-offset-4">
          Read more about this repair
        </Link>
      )}
    </div>
  );
}
