"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * TEMPORARY hero graphic (illustration, not a photograph).
 * A phone whose cracked glass is "repaired" by a sweeping line.
 * Replace with a real product/repair photograph when available.
 */
export function PhoneRepair() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto aspect-[9/18.5] w-[min(58vw,15rem)] sm:w-[16rem] lg:w-[19rem]" aria-hidden>
      <div className="absolute inset-0 rounded-[2.6rem] bg-slate p-[0.55rem] shadow-[0_40px_80px_-30px_rgba(39,55,70,0.55)]">
        <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-gradient-to-b from-ivory to-mist">
          <div className="absolute left-1/2 top-2.5 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-slate" />
          {/* clean glass */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <span className="font-display text-[2.2rem] font-extrabold tracking-[-0.06em] text-slate">AHUJA</span>
            <span className="text-[0.45rem] font-bold uppercase tracking-[0.6em] text-bronze-deep">Mobiles</span>
          </div>
          {/* damaged glass, wiped away */}
          <motion.div
            className="absolute inset-0 bg-slate/[0.07]"
            initial={{ clipPath: "inset(0 0 0 0)" }}
            animate={reduce ? { clipPath: "inset(0 55% 0 0)" } : { clipPath: ["inset(0 0 0 0)", "inset(0 100% 0 0)", "inset(0 100% 0 0)", "inset(0 0 0 0)"] }}
            transition={{ duration: 9, ease: "easeInOut", repeat: Infinity, times: [0, 0.45, 0.8, 1] }}
          >
            <svg viewBox="0 0 100 200" className="h-full w-full" fill="none" stroke="#273746" strokeWidth="0.5" opacity="0.8">
              <path d="M62 0 L48 52 L30 78 L8 90 M48 52 L66 80 L96 96 M30 78 L38 118 L20 160 L28 200 M66 80 L58 130 L74 170 M38 118 L58 130 M48 52 L40 30 L24 14 M66 80 L84 50 L100 40" />
              <path d="M54 66 L44 70 L50 84 M42 100 L52 104 L46 118 M70 108 L62 118" opacity="0.6" />
            </svg>
          </motion.div>
          <motion.div
            className="absolute inset-y-0 w-px bg-bronze shadow-[0_0_14px_2px_rgba(177,139,98,0.55)]"
            initial={{ left: "0%" }}
            animate={reduce ? { opacity: 0 } : { left: ["0%", "100%", "100%", "0%"], opacity: [1, 1, 0, 0] }}
            transition={{ duration: 9, ease: "easeInOut", repeat: Infinity, times: [0, 0.45, 0.5, 1] }}
          />
        </div>
      </div>
      {/* side button hints */}
      <span className="absolute -right-[3px] top-[22%] h-14 w-[3px] rounded-r bg-slate" />
      <span className="absolute -left-[3px] top-[18%] h-8 w-[3px] rounded-l bg-slate" />
      <span className="absolute -left-[3px] top-[28%] h-12 w-[3px] rounded-l bg-slate" />
    </div>
  );
}
