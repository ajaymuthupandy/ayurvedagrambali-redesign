"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import WaterImage from "./WaterImage";
import HeroDrop from "./HeroDrop";
import { BOOK, TRIPADVISOR } from "@/lib/site";
import { goTo } from "@/lib/scroll";

export default function DepthHero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".h-bg", { scale: 1.25, duration: 2.2, ease: "power2.out" })
        .from(".h-word > span", { yPercent: 150, rotation: 6, duration: 1.2, stagger: 0.07 }, 0.25)
        .from(".h-fade", { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.8)
        .from(".h-card", { rotationY: -35, rotationX: 10, z: -200, autoAlpha: 0, duration: 1.4, stagger: 0.14 }, 0.5);
    }, el);
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
    const setters = layers.map((l) => ({ x: gsap.quickTo(l, "x", { duration: 1.1, ease: "power3" }), y: gsap.quickTo(l, "y", { duration: 1.1, ease: "power3" }), ry: gsap.quickTo(l, "rotationY", { duration: 1.1, ease: "power3" }), d: Number(l.dataset.depth) }));
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      setters.forEach((s) => { s.x(x * s.d * 40); s.y(y * s.d * 28); s.ry(x * s.d * 6); });
    };
    el.addEventListener("pointermove", move);
    return () => { el.removeEventListener("pointermove", move); ctx.revert(); };
  }, []);

  const words = ["Welcome", "to", "the", "heart", "of", "healing"];
  return (
    <section id="home" ref={root} className="hero-frame relative isolate overflow-clip bg-[var(--navy-deep)] text-[var(--ivory)] min-h-[640px] lg:min-h-0" style={{ perspective: "1200px" }}>
      <div className="absolute inset-0 overflow-hidden">
        <div data-depth="-0.4" className="absolute -inset-10">
          <WaterImage src="/img/hero-pool.webp" alt="Jungle infinity pool at Ayurvedagram Bali" className="h-bg" />
        </div>
      </div>
      {/* the pool is dimmed so the words and the drop lead */}
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(0,20,54,.92)_0%,rgba(0,20,54,.72)_45%,rgba(0,20,54,.5)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[rgba(0,16,42,.85)] to-transparent" />
      <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-[rgba(0,16,42,.5)] to-transparent" />

      <div className="wrap relative h-full grid lg:grid-rows-[minmax(0,1fr)] lg:grid-cols-[1.25fr_1fr] gap-8 items-center py-12 lg:py-0" style={{ transformStyle: "preserve-3d" }}>
        <div data-depth="0.25">
          <h1 className="display max-w-[11ch] !text-[clamp(48px,min(7.4vw,13svh),128px)]" aria-label="Welcome to the heart of healing">
            {words.map((w, i) => (
              <span key={i} className="h-word split-word" aria-hidden>
                <span className={w === "healing" ? "gold" : ""}>{w}&nbsp;</span>
              </span>
            ))}
          </h1>
          <p className="h-fade lead !text-[var(--ivory)]/85 mt-6 max-w-md">
            Authentic Kerala Ayurveda, deep in the jungle of Ubud.
          </p>
          <div className="h-fade mt-8 flex flex-wrap gap-3">
            <a href={BOOK} target="_blank" rel="noopener" className="btn btn-gold">Book your stay <span className="arr">→</span></a>
            <a href="#packages" onClick={(e) => { e.preventDefault(); goTo("packages"); }} className="btn btn-line">Explore packages</a>
          </div>
          <div className="h-fade mt-10 flex items-center gap-4">
            <a href={TRIPADVISOR} target="_blank" rel="noopener" aria-label="Tripadvisor reviews" className="block rounded-xl overflow-hidden ring-1 ring-white/15 hover:ring-[var(--gold)] transition">
              <Image src="/img/badge-tripadvisor.webp" alt="Tripadvisor five stars" width={456} height={368} className="h-14 w-auto" />
            </a>
            <div className="rounded-xl overflow-hidden ring-1 ring-white/15">
              <Image src="/img/badge-google.webp" alt="Google reviews" width={704} height={368} className="h-14 w-auto" />
            </div>
          </div>
        </div>

        <div className="relative hidden lg:block h-[86%] self-center" style={{ transformStyle: "preserve-3d" }}>
          <HeroDrop />
        </div>
      </div>
    </section>
  );
}
