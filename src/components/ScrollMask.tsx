"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * The single GSAP use: a scroll-scrubbed image mask that opens as the
 * workshop photo enters. (All other motion uses Motion for React.)
 */
export function ScrollMask({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ref.current,
        { clipPath: "inset(14% 10% 14% 10% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 8px)",
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 90%", end: "top 25%", scrub: 0.6 },
        },
      );
      gsap.fromTo(
        ref.current!.firstElementChild,
        { scale: 1.2 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 90%", end: "bottom 40%", scrub: 0.6 } },
      );
    });
    return () => mm.revert();
  }, []);
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`} style={{ willChange: "clip-path" }}>
      {children}
    </div>
  );
}
