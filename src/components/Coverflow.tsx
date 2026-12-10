"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FACILITIES } from "@/lib/site";

/* 3D coverflow of the village facilities: centre card faces you, neighbours angle away. */
export default function Coverflow() {
  const [i, setI] = useState(2);
  const [paused, setPaused] = useState(false);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const n = FACILITIES.length;
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((c) => (c + 1) % n), 3600);
    return () => window.clearInterval(t);
  }, [paused, n]);

  return (
    <div className="relative h-full flex flex-col">
      <div
        className="relative flex-1 min-h-[340px] select-none touch-pan-y overflow-hidden rounded-[var(--radius)]"
        style={{ perspective: "1500px" }}
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onPointerDown={(e) => { drag.current = { x: e.clientX, moved: false }; }}
        onPointerUp={(e) => {
          const d = drag.current; drag.current = null; if (!d) return;
          const dx = e.clientX - d.x;
          if (dx < -40) setI((c) => (c + 1) % n); else if (dx > 40) setI((c) => (c - 1 + n) % n);
        }}
      >
        {FACILITIES.map((f, k) => {
          let off = k - i;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const abs = Math.abs(off);
          return (
            <button
              key={f.name}
              onClick={() => setI(k)}
              aria-label={f.name}
              className="absolute left-1/2 top-1/2 h-[92%] aspect-[3/4] tile transition-all duration-[900ms]"
              style={{
                transform: `translate(-50%,-50%) translateX(${off * 56}%) translateZ(${-abs * 180}px) rotateY(${off * -38}deg)`,
                zIndex: 10 - abs, opacity: 1 - abs * 0.18,
                transitionTimingFunction: "cubic-bezier(.2,.8,.2,1)",
              }}
            >
              <Image src={`/img/${f.img}.webp`} alt={f.name} fill sizes="(min-width:1024px) 70vw, 200vw" className="object-cover pointer-events-none" />
              <span className="absolute inset-0 bg-gradient-to-t from-[rgba(22,14,6,.82)] to-transparent transition-opacity duration-700" style={{ opacity: abs ? 0.9 : 0.6 }} />
              <span className={`absolute inset-x-0 bottom-0 p-5 text-left text-[var(--ivory)] h3 transition-all duration-700 ${abs ? "opacity-0 translate-y-3" : "opacity-100"}`}>{f.name}</span>
            </button>
          );
        })}
      </div>
      <div className="flex justify-center gap-2 pt-3">
        {FACILITIES.map((f, k) => (
          <button key={f.name} onClick={() => setI(k)} aria-label={`Show ${f.name}`}
            className={`h-2 rounded-full transition-all duration-500 ${k === i ? "w-10 bg-[var(--gold)]" : "w-2 bg-[var(--navy)]/25 hover:bg-[var(--navy)]/50"}`} />
        ))}
      </div>
    </div>
  );
}
