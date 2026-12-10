"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* A stack of photos: the top card flips away in 3D and drops to the back. Click or wait. */
export default function ImageDeck({ images }: { images: { src: string; alt: string }[] }) {
  const [order, setOrder] = useState(images.map((_, i) => i));
  const [paused, setPaused] = useState(false);
  const next = () => setOrder((o) => [...o.slice(1), o[0]]);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(next, 3400);
    return () => window.clearInterval(t);
  }, [paused]);

  return (
    <button
      type="button" onClick={next} aria-label="Show next photo"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      className="relative block h-full w-full cursor-pointer" style={{ perspective: "1600px" }}
    >
      <AnimatePresence initial={false}>
        {order.slice(0, 3).map((idx, depth) => {
          const img = images[idx];
          return (
            <motion.div
              key={img.src}
              className="absolute inset-0 tile shadow-[0_30px_60px_-30px_rgba(22,14,6,.55)] ring-1 ring-[var(--gold)]/30"
              style={{ zIndex: 10 - depth, transformOrigin: "50% 100%" }}
              initial={{ rotateY: 0, x: 60, y: -40, opacity: 1, scale: 0.8 }}
              animate={{ x: depth * 22, y: depth * -16, rotate: depth * 2, scale: 1 - depth * 0.05, opacity: 1, rotateY: 0 }}
              exit={{ rotateY: -100, x: -240, scale: 0.8, opacity: 0, transition: { duration: 0.8, ease: [0.6, 0, 0.3, 1] } }}
              transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 95vw, 220vw" className="object-cover" />
            </motion.div>
          );
        })}
      </AnimatePresence>
      <span className="absolute bottom-4 left-4 z-20 rounded-full bg-[var(--navy-deep)]/80 px-4 py-2 text-[15px] text-[var(--ivory)]">Tap to flip</span>
    </button>
  );
}
