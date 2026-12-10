"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Treatment } from "@/lib/site";

/* Treatment cards: a warm veil opens as a circle from the exact point the pointer enters and
   closes toward the point it leaves. Tap toggles it on touch screens. No 3D spin, so no stutter. */
function Card({ t }: { t: Treatment }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const at = (e: React.PointerEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--y", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={open}
      aria-label={`${t.name}: ${t.line}`}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") { at(e); setOpen(true); } }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") { at(e); setOpen(false); } }}
      onClick={() => setOpen((o) => !o)}
      className="tile group relative block h-full w-full text-left"
      style={{ ["--x" as string]: "50%", ["--y" as string]: "100%" }}
    >
      <Image src={`/img/${t.img}.webp`} alt="" fill sizes="(min-width:1024px) 32vw, (min-width:640px) 40vw, 75vw"
        className={`object-cover transition-transform duration-[1200ms] ease-out ${open ? "scale-110" : "scale-100"}`} />
      <span className="absolute inset-0 bg-gradient-to-t from-[rgba(22,14,6,.88)] via-[rgba(22,14,6,.1)] to-transparent" />
      <span className="absolute inset-x-0 bottom-0 p-4 text-[var(--ivory)] text-[clamp(18px,1.3vw,21px)] leading-tight">{t.name}</span>
      <span
        className="absolute inset-0 flex flex-col justify-end bg-[linear-gradient(to_top,rgba(22,14,6,.92)_0%,rgba(22,14,6,.7)_55%,rgba(22,14,6,.35)_100%)] p-5 text-[var(--ivory)] transition-[clip-path] duration-700"
        style={{ clipPath: `circle(${open ? "150%" : "0%"} at var(--x) var(--y))`, transitionTimingFunction: "cubic-bezier(.2,.8,.2,1)" }}
      >
        <span className="block text-[clamp(19px,1.4vw,23px)] leading-tight">{t.name}</span>
        <span className="mt-3 block h-px w-10 bg-[var(--gold)]" />
        <span className="mt-3 block text-[16px] leading-snug text-[var(--ivory)]/90">{t.line}</span>
      </span>
    </button>
  );
}

export default function FlipGrid({ items }: { items: Treatment[] }) {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 lg:grid-rows-2 gap-[var(--gap)] h-full">
      {items.map((t) => (
        <li key={t.name} data-flip className="min-h-[230px] lg:min-h-0"><Card t={t} /></li>
      ))}
    </ul>
  );
}
