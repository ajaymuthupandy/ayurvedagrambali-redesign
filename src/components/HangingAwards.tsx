"use client";
import Image from "next/image";
import { useRef } from "react";

/* Certificates in wooden frames, hung from brass nails on cord. They sway as they come into
   view and swing once when touched. The touch is read on the still holder, not the moving frame,
   so a swinging frame can't re-trigger itself; the swing is small enough that frames never meet. */
const AWARDS = [
  { img: "award-1", w: 1241, h: 1755 },
  { img: "award-2", w: 1241, h: 1755 },
  { img: "award-senator", w: 1084, h: 1456 },
  { img: "award-3", w: 1241, h: 1755 },
];

export default function HangingAwards() {
  const frames = useRef<(HTMLDivElement | null)[]>([]);
  const hit = (i: number, e: React.PointerEvent<HTMLDivElement>) => {
    const el = frames.current[i];
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getAnimations().some((a) => a.id === "hit" && a.playState === "running")) return;
    const r = e.currentTarget.getBoundingClientRect();
    const d = e.clientX < r.left + r.width / 2 ? 1 : -1; // swing away from the hand
    const a = el.animate(
      [0, 3.2, -2.2, 1.2, -0.5, 0].map((deg) => ({ transform: `rotate(${deg * d}deg)` })),
      { duration: 2200, easing: "cubic-bezier(.25,.6,.3,1)" },
    );
    a.id = "hit";
  };
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-[clamp(16px,2.4vw,40px)] gap-y-10">
      {AWARDS.map((a, i) => (
        <div key={a.img} className="relative pt-[46px]" data-reveal onPointerEnter={(e) => hit(i, e)}>
          <svg viewBox="0 0 100 46" preserveAspectRatio="none" className="absolute inset-x-[14%] top-0 h-[46px] w-[72%] overflow-visible" aria-hidden>
            <circle cx="50" cy="4" r="4" fill="url(#nail)" />
            <defs><radialGradient id="nail" cx=".35" cy=".35"><stop offset="0" stopColor="#f6e7b8" /><stop offset="1" stopColor="#8a6a2a" /></radialGradient></defs>
          </svg>
          <div ref={(el) => { frames.current[i] = el; }} className="swing" style={{ animationDelay: `${i * 0.35}s` }}>
            <svg viewBox="0 0 100 46" preserveAspectRatio="none" className="absolute inset-x-[14%] -top-[42px] h-[44px] w-[72%]" aria-hidden>
              <path d="M50 2 L2 46 M50 2 L98 46" stroke="#6b5a3a" strokeWidth="1.2" fill="none" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="frame-wood">
              <div className="relative bg-white p-[6%]">
                <div className="relative" style={{ aspectRatio: `${a.w}/${a.h}` }}>
                  <Image src={`/img/${a.img}.webp`} alt="Award certificate for Ayurvedagram Bali" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
                </div>
              </div>
              <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,.35)_0%,rgba(255,255,255,0)_35%)]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
