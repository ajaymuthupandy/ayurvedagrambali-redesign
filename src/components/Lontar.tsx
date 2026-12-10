"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Split from "./Split";

/* A lontar: the palm-leaf manuscript of Bali, where the classical Ayurvedic texts were inscribed.
   Three leaves strung on a red cord between teak boards. The chosen leaf slides out of the bundle
   and takes a wax seal; the photo beside it comes into focus. */
const ITEMS = [
  { img: "shirodhara-drip", badge: "badge-oasis", title: "Truly traditional", line: "Every protocol follows the classical Ayurvedic texts, unchanged." },
  { img: "doctor", badge: "badge-team", title: "Kerala's 800-year lineage", line: "Doctors and therapists trained in Kerala's healing families." },
  { img: "herbs", badge: null, title: "Organic, award-winning medicines", line: "Herbal oils and remedies with global recognition." },
];

function Lotus() {
  return (
    <svg viewBox="0 0 48 48" className="h-[58%] w-[58%]" fill="none" stroke="#f3d9a0" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
      <path d="M24 10c5 6 5 16 0 24-5-8-5-18 0-24Z" />
      <path d="M24 34c-3-7-9-12-16-13 1 7 7 13 16 13Zm0 0c3-7 9-12 16-13-1 7-7 13-16 13Z" />
      <path d="M10 37h28" />
    </svg>
  );
}

export default function Lontar() {
  const [a, setA] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setA((x) => (x + 1) % ITEMS.length), 5000);
    return () => window.clearInterval(t);
  }, [hold, a]);
  const it = ITEMS[a];

  return (
    <div className="grid lg:grid-cols-[1fr_1.15fr] gap-[clamp(20px,3vw,52px)] h-full">
      {/* photo, pulled into focus */}
      <div className="tile relative isolate min-h-[340px] lg:min-h-0 order-2 lg:order-1 [transform:translateZ(0)]">
        <AnimatePresence initial={false}>
          <motion.div key={it.img} className="absolute inset-0"
            initial={{ opacity: 0, filter: "blur(16px)", scale: 1.08 }}
            animate={{ opacity: 1, filter: "blur(0px)", scale: 1, transitionEnd: { filter: "none" } }}
            exit={{ opacity: 0, transition: { duration: 0.9, delay: 0.3 } }}
            transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}>
            <Image src={`/img/${it.img}.webp`} alt={it.title} fill sizes="(min-width:1024px) 60vw, 150vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* the manuscript */}
      <div className="flex flex-col gap-[clamp(14px,2.4vh,26px)] min-h-0 order-1 lg:order-2" onMouseLeave={() => setHold(false)}>
        <Split text="What makes us unique" className="h2 text-[var(--navy)]" />
        <div className="relative flex-1 flex flex-col min-h-0 px-[clamp(10px,1.4vw,22px)]">
          {/* the cord, seen between the leaves */}
          <span aria-hidden className="absolute top-3 bottom-3 left-[calc(clamp(10px,1.4vw,22px)+8%)] w-[4px] -translate-x-1/2 rounded-full bg-[repeating-linear-gradient(160deg,#9b2a17_0_4px,#5e130a_4px_7px)]" />
          <span aria-hidden className="teak relative z-10 block h-[clamp(14px,2vh,20px)] -mx-[clamp(10px,1.4vw,22px)] rounded-[6px]" />
          <ul className="relative z-10 flex-1 flex flex-col gap-[clamp(8px,1.4vh,14px)] py-[clamp(8px,1.4vh,14px)] min-h-0">
            {ITEMS.map((x, i) => {
              const on = i === a;
              return (
                <li key={x.title} className="flex-1 min-h-[104px]">
                  <button type="button" aria-pressed={on}
                    onMouseEnter={() => { setA(i); setHold(true); }} onFocus={() => setA(i)} onClick={() => setA(i)}
                    className={`lontar relative h-full w-full text-left pl-[15%] pr-[clamp(84px,9vw,120px)] flex flex-col justify-center transition-[transform,filter,box-shadow] duration-700 ${on ? "lontar-on" : ""}`}
                    style={{ transitionTimingFunction: "cubic-bezier(.2,.8,.2,1)", transform: on ? "translateX(clamp(-26px,-1.8vw,-12px)) rotate(-.6deg)" : "none" }}>
                    <span aria-hidden className="lontar-hole absolute left-[8%] top-1/2 -translate-x-1/2 -translate-y-1/2" />
                    <span className={`block lontar-ink text-[clamp(22px,1.9vw,34px)] leading-[1.1] transition-opacity duration-500 ${on ? "opacity-100" : "opacity-60"}`}>{x.title}</span>
                    <span className={`mt-2 block text-[16px] leading-snug text-[#5b3d1b] transition-opacity duration-500 ${on ? "opacity-100" : "opacity-55"}`}>{x.line}</span>
                    {/* wax seal on the chosen leaf */}
                    <span aria-hidden className={`absolute right-[clamp(14px,1.6vw,26px)] top-1/2 grid aspect-square w-[clamp(60px,5.6vw,84px)] place-items-center rounded-full seal transition-[transform,opacity] duration-700 ${on ? "opacity-100 -translate-y-1/2 scale-100 rotate-0" : "opacity-0 -translate-y-1/2 scale-150 rotate-12"}`}>
                      {on && (x.badge
                        ? <span className="relative block h-[70%] w-[70%] overflow-hidden rounded-full ring-1 ring-[#f3d9a0]/50"><Image src={`/img/${x.badge}.webp`} alt="" fill sizes="80px" className="object-cover" /></span>
                        : <Lotus />)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <span aria-hidden className="teak relative z-10 block h-[clamp(14px,2vh,20px)] -mx-[clamp(10px,1.4vw,22px)] rounded-[6px]" />
        </div>
      </div>
    </div>
  );
}
