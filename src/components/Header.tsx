"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Wordmark } from "@/components/Wordmark";
import { navigation } from "@/data/services";
import { links } from "@/lib/links";
import { business } from "@/config/business";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open ? "bg-ivory/90 backdrop-blur-md border-b border-slate/10" : "bg-transparent"
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between">
          <Link href="/#top" aria-label="AHUJA Mobiles — home" onClick={() => setOpen(false)}>
            <Wordmark size="sm" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navigation.map((n) => (
              <a key={n.href} href={n.href} className="relative text-sm font-semibold text-slate after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-bronze after:transition-all hover:after:w-full">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={links.whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-2 rounded-full bg-slate px-5 text-sm font-bold text-ivory transition hover:bg-ink sm:inline-flex"
            >
              <MessageCircle size={16} aria-hidden /> WhatsApp
            </a>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="grid size-11 place-items-center rounded-full text-slate lg:hidden"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-ivory px-6 pb-8 pt-24 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-1">
              {navigation.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.6 }}
                  className="flex items-baseline gap-4 border-b border-slate/10 py-3.5 font-display text-[2.1rem] font-bold tracking-tight text-slate"
                >
                  <span className="text-xs font-bold text-bronze-deep">0{i + 1}</span>
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <div className="grid gap-3">
              <a href={links.call} className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-slate font-bold text-ivory">
                <Phone size={18} /> Call {business.phone.display}
              </a>
              <a href={links.whatsapp()} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-center gap-2 rounded-full border border-slate/25 font-bold text-slate">
                <MessageCircle size={18} /> WhatsApp us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Thumb-reach action bar, mobile only. Footer reserves matching space. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate/10 bg-ivory/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a href={links.call} className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate/25 text-[0.95rem] font-bold text-slate">
          <Phone size={17} aria-hidden /> Call
        </a>
        <a href={links.whatsapp()} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-slate text-[0.95rem] font-bold text-ivory">
          <MessageCircle size={17} aria-hidden /> WhatsApp
        </a>
      </div>
    </div>
  );
}
