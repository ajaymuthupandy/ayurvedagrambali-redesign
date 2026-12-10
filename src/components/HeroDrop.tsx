"use client";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* A drop of warm oil that holds the treatments. Its outline breathes slowly and leans toward the
   pointer like liquid. Each new photo rises into it from below like oil filling the drop, so two
   photos never show through each other. The shape always stays inside its box. Click for the next. */
const SLIDES = [
  { img: "shirodhara", label: "Shirodhara" },
  { img: "t-poultice", label: "Herbal poultice" },
  { img: "yoga-assist", label: "Guided yoga" },
  { img: "meditation", label: "Meditation" },
];
const PTS = 9;

// Smooth closed curve through the points (Catmull-Rom as cubic Béziers).
function path(t: number, phase: number, lean: { a: number; k: number }) {
  const p: [number, number][] = [];
  for (let i = 0; i < PTS; i++) {
    const a = (i / PTS) * Math.PI * 2 - Math.PI / 2;
    // largest possible reach: 0.36 + 0.055 + 0.08 (top) + 0.03 (lean) = 0.525, so it never leaves the box
    let r = 0.36 + 0.035 * Math.sin(t * 0.7 + i * 1.9 + phase) + 0.02 * Math.sin(t * 1.5 + i * 3.1 + phase * 2);
    r += 0.08 * Math.max(0, -Math.sin(a)) ** 8; // the drop's gentle point at the top
    r += 0.03 * lean.k * Math.max(0, Math.cos(a - lean.a)) ** 2;
    p.push([0.5 + r * Math.cos(a), 0.545 + r * Math.sin(a)]);
  }
  let d = `M${p[0][0].toFixed(4)} ${p[0][1].toFixed(4)}`;
  for (let i = 0; i < PTS; i++) {
    const p0 = p[(i - 1 + PTS) % PTS], p1 = p[i], p2 = p[(i + 1) % PTS], p3 = p[(i + 2) % PTS];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(4)} ${c1[1].toFixed(4)} ${c2[0].toFixed(4)} ${c2[1].toFixed(4)} ${p2[0].toFixed(4)} ${p2[1].toFixed(4)}`;
  }
  return d + "Z";
}

export default function HeroDrop() {
  const id = useId().replace(/:/g, "");
  const box = useRef<HTMLDivElement>(null);
  const clip = useRef<SVGPathElement>(null);
  const lean = useRef({ a: 0, k: 0, target: 0 });
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % SLIDES.length), 4600);
    return () => window.clearInterval(t);
  }, [i]);

  useEffect(() => {
    const el = box.current; if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, on = true;
    const t0 = performance.now();
    const draw = (now: number) => {
      const t = reduce ? 0 : (now - t0) / 1000, l = lean.current;
      l.k += (l.target - l.k) * 0.06;
      clip.current?.setAttribute("d", path(t, 0, l));
    };
    const loop = (now: number) => { raf = requestAnimationFrame(loop); if (on) draw(now); };
    draw(t0);
    if (!reduce) raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => (on = e.isIntersecting)); io.observe(el);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  const move = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    lean.current.a = Math.atan2((e.clientY - r.top) / r.height - 0.5, (e.clientX - r.left) / r.width - 0.5);
    lean.current.target = 1;
  };

  return (
    <div className="relative h-full aspect-[0.84] ml-auto mr-[3%] flex flex-col">
      <svg width="0" height="0" className="absolute" aria-hidden>
        <clipPath id={id} clipPathUnits="objectBoundingBox"><path ref={clip} /></clipPath>
      </svg>
      <div ref={box} data-depth="0.7" className="h-card relative flex-1 cursor-pointer"
        onPointerMove={move} onPointerLeave={() => (lean.current.target = 0)}
        onClick={() => setI((x) => (x + 1) % SLIDES.length)}>
        {/* warm glow so the drop lifts off the dimmed pool */}
        <span aria-hidden className="absolute -inset-[10%] rounded-full bg-[radial-gradient(closest-side,rgba(230,200,140,.18),rgba(230,200,140,.06)_55%,transparent)]" />
        {/* soft shadow pooled under the drop */}
        <span aria-hidden className="absolute left-[10%] right-[10%] bottom-[-4%] h-[18%] rounded-[50%] bg-black/45 blur-2xl" />
        <div className="absolute inset-0 overflow-hidden bg-[var(--navy-deep)]" style={{ clipPath: `url(#${id})` }}>
          <AnimatePresence initial={false}>
            <motion.div key={SLIDES[i].img} className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent_0%,#000_9%)]"
              style={{ zIndex: 2 }} initial={{ y: "100%" }} animate={{ y: "0%", transitionEnd: { maskImage: "none" } }} exit={{ scale: 1.06, zIndex: 1, transition: { duration: 1.5, ease: "linear" } }}
              transition={{ duration: 1.4, ease: [0.65, 0, 0.25, 1] }}>
              <Image src={`/img/${SLIDES[i].img}.webp`} alt={SLIDES[i].label} fill priority={i === 0} sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          {/* warm light catching the top of the drop */}
          <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_40%_at_35%_14%,rgba(255,236,200,.14),transparent_70%)]" />
          {/* a soft dark inner edge gives the drop depth */}
          <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side_at_50%_55%,transparent_72%,rgba(0,16,42,.45)_100%)]" />
        </div>
      </div>
      <p className="relative mt-6 text-center text-[clamp(20px,1.6vw,28px)] gold" aria-live="polite">
        <span key={i} className="inline-block animate-[panelIn_.8s_ease_both]">{SLIDES[i].label}</span>
      </p>
    </div>
  );
}
