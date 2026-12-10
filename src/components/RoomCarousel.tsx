"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BOOK, ROOMS } from "@/lib/site";

/* Room slideshow. Left: a room index with thumbnails and a running progress line.
   Right: the photo wipes in with a slow zoom and can be swiped; the room's story and booking sit beneath it. */
export default function RoomCarousel() {
  const [[i, dir], set] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const go = useCallback((d: number) => set(([c]) => [(c + d + ROOMS.length) % ROOMS.length, d]), []);
  const pick = (k: number) => set(([c]) => [k, k >= c ? 1 : -1]);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => go(1), 5600);
    return () => window.clearInterval(t);
  }, [paused, go, i]);
  const r = ROOMS[i];

  return (
    <div className="grid lg:grid-cols-[0.85fr_1.6fr] gap-[clamp(20px,3vw,48px)] h-full"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex flex-col gap-5 min-h-0 order-2 lg:order-1">
        <h2 className="h2">Rooms to heal in</h2>
        <ul className="lg:flex-1 flex flex-col border-t border-white/15 min-h-0">
          {ROOMS.map((x, k) => (
            <li key={x.name} className="lg:flex-1 border-b border-white/15 min-h-0">
              <button onClick={() => pick(k)} className={`group relative w-full h-full py-2.5 flex items-center gap-4 text-left transition-colors duration-500 ${k === i ? "text-[var(--ivory)]" : "text-[var(--ivory)]/55 hover:text-[var(--ivory)]/90"}`}>
                <span className={`relative shrink-0 h-[clamp(52px,10vh,104px)] aspect-[4/3] overflow-hidden rounded-lg ring-1 transition duration-500 ${k === i ? "ring-[var(--gold)]" : "ring-white/10 opacity-60 group-hover:opacity-100"}`}>
                  <Image src={`/img/${x.img}.webp`} alt="" fill sizes="160px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                </span>
                <span className={`flex-1 text-[clamp(18px,1.3vw,21px)] transition-transform duration-500 ${k === i ? "translate-x-1" : ""}`}>{x.name}</span>
                <span className="text-[16px] gold text-right leading-tight">{x.units}<br />{x.size}</span>
                {k === i && !paused && <span key={`bar-${i}`} className="absolute left-0 bottom-[-1px] h-px bg-[var(--gold)] animate-[grow_5.6s_linear_both]" />}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col min-h-0 order-1 lg:order-2">
        <div className="relative flex-1 min-h-[300px] max-h-[700px] tile bg-[var(--navy)]">
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={r.name}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
              initial={{ clipPath: dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              exit={{ opacity: 0.5, transition: { duration: 1 } }}
              transition={{ duration: 1, ease: [0.7, 0, 0.2, 1] }}
              drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.12}
              onDragEnd={(_, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1); }}
            >
              <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 5.5, ease: "linear" }}>
                <Image src={`/img/${r.img}.webp`} alt={r.name} fill sizes="(min-width:1024px) 80vw, 220vw" className="object-cover pointer-events-none" />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
        {/* the chosen room, under its photo */}
        <div className="mt-[var(--gap)] min-h-[118px] flex items-center" style={{ perspective: "900px" }}>
          <AnimatePresence mode="wait">
            <motion.div key={r.name} className="w-full flex flex-wrap items-center justify-between gap-x-8 gap-y-3"
              initial={{ y: 30, opacity: 0, rotateX: -40 }} animate={{ y: 0, opacity: 1, rotateX: 0 }} exit={{ y: -24, opacity: 0, rotateX: 30 }}
              transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }} style={{ transformOrigin: "50% 100%" }}>
              <div>
                <p className="text-[clamp(28px,2.5vw,42px)] leading-none gold">{r.name}</p>
                <p className="lead !text-[var(--ivory)]/80 mt-2.5">{r.line}</p>
              </div>
              <a href={BOOK} target="_blank" rel="noopener" className="btn btn-gold shrink-0">Book this room <span className="arr">→</span></a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
