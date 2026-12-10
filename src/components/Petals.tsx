"use client";
import { useEffect, useRef } from "react";

/* Frangipani flowers drifting down through the section: shaded petals, a warm yellow heart,
   a slow 3D tumble. The flower (with its soft shadow) is painted once into a sprite; each frame
   only stamps that sprite, so the animation costs almost nothing. Pauses off-screen. */
type F = { x: number; y: number; r: number; rot: number; spin: number; flip: number; fs: number; vy: number; sway: number; ph: number };

function flower(ctx: CanvasRenderingContext2D, r: number) {
  for (let k = 0; k < 5; k++) {
    ctx.save();
    ctx.rotate((k * Math.PI * 2) / 5);
    const g = ctx.createLinearGradient(0, 0, 0, -r);
    g.addColorStop(0, "#f2b93b"); g.addColorStop(0.32, "#fbe7a6"); g.addColorStop(0.55, "#fffaf0"); g.addColorStop(1, "#ffffff");
    ctx.fillStyle = g;
    ctx.shadowColor = "rgba(60,40,10,.25)"; ctx.shadowBlur = r * 0.25; ctx.shadowOffsetY = r * 0.08;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(r * 0.55, -r * 0.15, r * 0.7, -r * 0.9, r * 0.05, -r);
    ctx.bezierCurveTo(-r * 0.25, -r * 0.95, -r * 0.3, -r * 0.4, 0, 0);
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(200,150,60,.18)"; ctx.lineWidth = Math.max(0.6, r * 0.02);
    ctx.beginPath(); ctx.moveTo(0, -r * 0.1); ctx.quadraticCurveTo(r * 0.2, -r * 0.5, r * 0.05, -r * 0.92); ctx.stroke();
    ctx.restore();
  }
  const c = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.28);
  c.addColorStop(0, "#e9a92a"); c.addColorStop(1, "rgba(242,185,59,0)");
  ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2); ctx.fill();
}

export default function Petals({ count = 9 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    let w = 0, h = 0, raf = 0, visible = false, last = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = () => { const r = cv.getBoundingClientRect(); w = r.width; h = r.height; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    const make = (top: boolean): F => ({
      x: Math.random() * w, y: top ? -60 - Math.random() * h * 0.5 : Math.random() * h,
      r: 16 + Math.random() * 20, rot: Math.random() * 6.28, spin: (Math.random() - 0.5) * 0.9,
      flip: Math.random() * 6.28, fs: 0.6 + Math.random() * 0.9, vy: 22 + Math.random() * 26, sway: 20 + Math.random() * 40, ph: Math.random() * 6.28,
    });
    const fl = Array.from({ length: count }, () => make(false));
    // paint the flower once, shadow included
    const R = 40, S = Math.ceil(R * 2.6 * dpr);
    const sprite = document.createElement("canvas"); sprite.width = sprite.height = S;
    const sc = sprite.getContext("2d")!;
    sc.setTransform(dpr, 0, 0, dpr, S / 2, S / 2);
    flower(sc, R);
    const half = S / dpr / 2;
    const ro = new ResizeObserver(size); ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = performance.now(); }); io.observe(cv);
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = 0.92;
      for (let i = 0; i < fl.length; i++) {
        const f = fl[i];
        f.y += f.vy * dt; f.ph += dt * 0.9; f.rot += f.spin * dt; f.flip += f.fs * dt;
        const x = f.x + Math.sin(f.ph) * f.sway;
        if (f.y > h + 60) fl[i] = make(true);
        const k = f.r / R;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.translate(x, f.y); ctx.rotate(f.rot); ctx.scale(k, k * (0.35 + 0.65 * Math.abs(Math.cos(f.flip))));
        ctx.drawImage(sprite, -half, -half, half * 2, half * 2);
      }
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [count]);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
