"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

/**
 * Vertical (9:16) reel player. Nothing downloads until the visitor taps play
 * (preload="none" + poster), so it costs the page nothing on mobile data.
 */
export function ReelPlayer({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [started, setStarted] = useState(false);

  // Pause when scrolled away so it never plays unseen.
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) node.pause();
    }, { threshold: 0.25 });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setStarted(true);
    } else v.pause();
  };

  return (
    <div className="relative mx-auto aspect-[9/16] w-[min(74vw,19rem)] overflow-hidden rounded-[2rem] bg-ink shadow-[0_40px_80px_-30px_rgba(22,33,43,0.55)] ring-[6px] ring-slate lg:w-[21rem]">
      <video
        ref={ref}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        muted={muted}
        loop
        aria-label={title}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={toggle}
        className="h-full w-full cursor-pointer object-cover"
      />
      {!playing && (
        <button
          type="button"
          onClick={toggle}
          aria-label={started ? "Resume reel" : "Play campaign reel"}
          className="absolute inset-0 grid place-items-center bg-ink/15 transition hover:bg-ink/25 focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-bronze"
        >
          <span className="grid size-16 place-items-center rounded-full bg-ivory text-slate shadow-lg">
            <Play size={26} fill="currentColor" className="translate-x-0.5" aria-hidden />
          </span>
        </button>
      )}
      {playing && (
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/70 to-transparent p-3">
          <button
            type="button"
            onClick={toggle}
            aria-label="Pause reel"
            className="grid size-11 place-items-center rounded-full bg-ivory/90 text-slate"
          >
            <Pause size={18} fill="currentColor" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Turn sound on" : "Turn sound off"}
            className="grid size-11 place-items-center rounded-full bg-ivory/90 text-slate"
          >
            {muted ? <VolumeX size={18} aria-hidden /> : <Volume2 size={18} aria-hidden />}
          </button>
        </div>
      )}
    </div>
  );
}
