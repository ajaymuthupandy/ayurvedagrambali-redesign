"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollState } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);
let lenis: Lenis | null = null;

export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ duration: 1.05, smoothWheel: true, autoRaf: false });
    scrollState.lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis?.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis?.destroy(); lenis = null; scrollState.lenis = null; };
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {});
    let cancelled = false;
    const start = () => { if (!cancelled) ctx.add(() => {
      // counters always resolve to their final value
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        if (reduce) { el.textContent = String(end); return; }
        const o = { v: 0 };
        gsap.to(o, {
          v: end, duration: 1.8, ease: "power2.out",
          onUpdate: () => { el.textContent = String(Math.round(o.v)); },
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
      document.querySelectorAll<SVGCircleElement>("[data-dial]").forEach((el) => {
        const end = Number(el.dataset.dial);
        if (reduce) { el.style.strokeDashoffset = String(end); return; }
        gsap.to(el, { strokeDashoffset: end, duration: 2.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      });
      document.querySelectorAll<HTMLElement>(".swing").forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => el.classList.add("go") });
      });
      if (reduce) return;
      // continuous flow: each section's content settles in as it arrives, the hero recedes as it leaves
      const secs = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
      secs.forEach((sec, i) => {
        const inner = sec.querySelector<HTMLElement>(":scope > .wrap");
        if (!inner) return;
        if (i === 0) {
          gsap.to(inner, { yPercent: -10, autoAlpha: 0.2, ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: "bottom top", scrub: true } });
          return;
        }
        // transform + opacity only: these run on the GPU, so scrolling never has to repaint the section
        // plays once: the start state is applied only when the section reaches the screen, and once
        // settled the tween is removed so the content stays at rest when scrolling back up
        const tw = gsap.fromTo(inner, { y: 56, scale: 0.97, autoAlpha: 0.3 }, {
          y: 0, scale: 1, autoAlpha: 1, ease: "none", force3D: true, immediateRender: false,
          scrollTrigger: { trigger: sec, start: "top bottom", end: "top 40%", scrub: 0.6 },
          onComplete: () => { tw.scrollTrigger?.kill(); tw.kill(); gsap.set(inner, { clearProps: "transform,opacity,visibility" }); },
        });
      });
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        gsap.from(el.querySelectorAll(".split-word > span"), {
          yPercent: 150, rotation: 4, duration: 1, ease: "power4.out", stagger: 0.05,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 92%", once: true,
        onEnter: (els) => gsap.from(els, { y: 30, autoAlpha: 0, duration: 0.7, ease: "power3.out", stagger: 0.08, overwrite: true }),
      });
      // 3D flip-in for cards
      ScrollTrigger.batch("[data-flip]", {
        start: "top 92%", once: true,
        onEnter: (els) => gsap.from(els, { rotationX: -24, y: 40, autoAlpha: 0, transformOrigin: "50% 100%", duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }),
      });
      // in-frame parallax (image clipped by its tile)
      document.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -7, scale: 1.16 }, {
          yPercent: 7, scale: 1.16, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      // clip reveal for images
      document.querySelectorAll<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(18% 12% 18% 12% round 22px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 22px)", ease: "none",
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: true },
        });
      });
    }); };
    let timer = 0;
    const onLoad = () => { timer = window.setTimeout(start, 60); };
    if (document.readyState === "complete") onLoad(); else window.addEventListener("load", onLoad, { once: true });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { cancelled = true; clearTimeout(timer); window.removeEventListener("load", onLoad); ctx.revert(); };
  }, [path]);

  return null;
}
