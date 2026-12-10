"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Pkg } from "@/lib/site";

export default function Ring3D({ items }: { items: Pkg[] }) {
  const ring = useRef<HTMLDivElement>(null);
  const st = useRef({ rot: 0, vel: 0.06, drag: false, lastX: 0, hover: false, moved: 0, target: null as number | null });
  const [radius, setRadius] = useState(560);
  const [active, setActive] = useState(0);
  const n = items.length, step = 360 / n;

  useEffect(() => {
    const fit = () => setRadius(window.innerWidth < 640 ? 260 : window.innerWidth < 1024 ? 400 : Math.min(700, window.innerWidth * 0.42));
    fit(); window.addEventListener("resize", fit);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, visible = true;
    // only spin while the ring is on screen
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (ring.current?.parentElement) io.observe(ring.current.parentElement);
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const s = st.current;
      if (!s.drag) {
        if (s.target !== null) { s.rot += (s.target - s.rot) * 0.08; if (Math.abs(s.target - s.rot) < 0.05) { s.rot = s.target; s.target = null; } }
        else { if (!s.hover && !reduce) s.rot -= 0.06; s.vel *= 0.94; s.rot += s.vel; }
      }
      if (ring.current) ring.current.style.transform = `translateZ(${-radius}px) rotateY(${s.rot}deg)`;
      const idx = ((Math.round(-s.rot / step) % n) + n) % n;
      setActive((a) => (a === idx ? a : idx));
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", fit); };
  }, [radius, n, step]);

  const down = (e: React.PointerEvent) => { const s = st.current; s.drag = true; s.target = null; s.lastX = e.clientX; s.moved = 0; s.vel = 0; };
  const move = (e: React.PointerEvent) => { const s = st.current; if (!s.drag) return; const dx = e.clientX - s.lastX; s.lastX = e.clientX; s.moved += Math.abs(dx); s.rot += dx * 0.18; s.vel = dx * 0.18; };
  const up = () => { st.current.drag = false; };

  return (
    <div className="relative h-full flex flex-col">
      <div
        className="relative flex-1 min-h-[380px] select-none cursor-grab active:cursor-grabbing touch-pan-y"
        style={{ perspective: "1600px" }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onMouseEnter={() => (st.current.hover = true)} onMouseLeave={() => { st.current.hover = false; up(); }}
      >
        <div ref={ring} className="absolute left-1/2 top-1/2 p3d" style={{ width: 0, height: 0 }}>
          {items.map((p, i) => (
            <button
              key={p.name}
              type="button"
              aria-label={`Show ${p.name}`}
              onClick={() => { if (st.current.moved > 6) return; const cur = Math.round(-st.current.rot / step); const d = ((i - cur) % n + n) % n; const delta = d > n / 2 ? d - n : d; st.current.vel = 0; st.current.target = -(cur + delta) * step; }}
              className="absolute block text-left w-[230px] sm:w-[270px] lg:w-[min(350px,25vw)] aspect-[3/4] -translate-x-1/2 -translate-y-1/2 tile ring-1 ring-[var(--gold)]/40 transition-[filter] duration-500"
              style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)`, backfaceVisibility: "hidden", filter: i === active ? "none" : "brightness(.72) saturate(.85)" }}
            >
              <Image src={`/img/${p.img}.webp`} alt={p.name} fill sizes="400px" className="object-cover pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(22,14,6,.9)] via-[rgba(22,14,6,.18)] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-[var(--ivory)]">
                <h3 className="h3">{p.name}</h3>
                <p className="text-[16px] text-[var(--ivory)]/80 mt-1">{p.line}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
      <p className="pt-3 text-center text-[18px] text-[var(--ivory)]/85">{items[active]?.name}</p>
    </div>
  );
}
