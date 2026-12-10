"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

/* The contact backdrop. A stone Buddha sits in shadow among bamboo; an incense stick burns in
   the pebbles at its knee. The smoke rises as a thin thread, breaks into curls, and wherever it
   drifts the photo is lit — until the statue itself stands revealed. Photo: Wikimedia Commons, CC0. */

const SRC = "/img/buddha.webp";
// Positions in photo units (0..1). The photo box keeps the photo's 4:3 ratio, so no cropping maths.
const STATUE = { x: 0.47, y: 0.5, rx: 0.2, ry: 0.42 };
const BASE = { x: 0.605, y: 0.925 }; // pebbles at the statue's right knee

function blob(size: number) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d")!; const r = size / 2;
  const grd = g.createRadialGradient(r, r, 0, r, r, r);
  grd.addColorStop(0, "rgba(0,0,0,1)"); grd.addColorStop(0.25, "rgba(0,0,0,.82)"); grd.addColorStop(0.5, "rgba(0,0,0,.45)"); grd.addColorStop(0.75, "rgba(0,0,0,.14)"); grd.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grd; g.fillRect(0, 0, size, size);
  return c;
}

export default function Shrine() {
  const box = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLCanvasElement>(null);
  const photo = useRef<HTMLImageElement>(null); // the canvas reuses this already-decoded, right-sized image

  useEffect(() => {
    const el = box.current, cv = ref.current; if (!el || !cv) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25); // soft smoke and a dimmed photo: no need for full retina
    const mask = document.createElement("canvas"); const mctx = mask.getContext("2d")!;
    const MS = 0.5; // mask resolution
    const soft = blob(64);
    const img = photo.current; if (!img) return;

    let w = 0, h = 0, raf = 0, visible = false, lit = false, litAt = 0, time = 0, last = performance.now();
    const geo = { ox: 0, oy: 0, dw: 0, dh: 0 };
    const at = (u: number, v: number) => [geo.ox + u * geo.dw, geo.oy + v * geo.dh] as const;
    const size = () => {
      const r = el.getBoundingClientRect(); w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mask.width = Math.ceil(w * MS); mask.height = Math.ceil(h * MS); mctx.setTransform(MS, 0, 0, MS, 0, 0);
      geo.dw = w; geo.dh = h; geo.ox = 0; geo.oy = 0;
    };
    size();

    const tip = () => {
      const [bx, by] = at(BASE.x, BASE.y);
      const k = geo.dh / 750; // scale of the photo on screen
      const stick = 0.2 * geo.dh;
      return { bx, by, k, stick, tipX: bx - stick * 0.07, tipY: by - stick };
    };

    // Two close strands that twist round each other, like a real incense thread.
    type Pt = { x: number; y: number; age: number };
    const strands = [{ pts: [] as Pt[], seed: 0.4 }, { pts: [] as Pt[], seed: 1.9 }];
    const LIFE = 6.2;

    // Fixed randomness for the stick's surface, so the texture doesn't shimmer frame to frame.
    const grains = Array.from({ length: 70 }, () => ({ t: 0.23 + Math.random() * 0.69, s: Math.random() * 2 - 1, l: Math.random() }));
    const ashJit = Array.from({ length: 7 }, () => [Math.random(), Math.random()] as const);
    const flakes = Array.from({ length: 9 }, () => ({ a: Math.random() * Math.PI * 2, r: 0.25 + Math.random() * 0.6, l: Math.random() }));

    const step = (dt: number, tipX: number, tipY: number) => {
      for (const s of strands) {
        s.pts.unshift({ x: tipX + (s.seed - 1.15) * 0.8, y: tipY, age: 0 });
        for (const p of s.pts) {
          p.age += dt;
          const rise = tipY - p.y; // laminar for the first stretch, then it starts to curl
          const turb = Math.min(1, Math.max(0, (rise - 16) / 110)) ** 1.4;
          const field = Math.sin(p.y * 0.021 + time * 0.9 + s.seed) * 30 + Math.sin(p.y * 0.052 - time * 1.7 + s.seed * 2.3) * 13;
          p.x += (field * turb - 10 * turb + Math.sin(time * 0.35) * 5 * turb) * dt;
          p.y -= (40 + p.age * 5) * dt;
        }
        while (s.pts.length && s.pts[s.pts.length - 1].age > LIFE) s.pts.pop();
      }
    };

    const frame = (dt: number) => {
      time += dt;
      const { bx, by, k, stick, tipX, tipY } = tip();
      step(dt, tipX, tipY);

      // 1) the reveal mask: smoke lights what it touches, the statue's light grows and stays
      mctx.globalCompositeOperation = "destination-out";
      mctx.fillStyle = "rgba(0,0,0,0.012)"; mctx.fillRect(0, 0, w, h);
      mctx.globalCompositeOperation = "source-over";
      if (lit) {
        for (const s of strands) for (let i = 6; i < s.pts.length; i += 5) {
          const p = s.pts[i], fade = Math.max(0, 1 - p.age / LIFE), r = 14 + p.age * 22;
          mctx.globalAlpha = 0.05 * fade; mctx.drawImage(soft, p.x - r, p.y - r, r * 2, r * 2);
        }
        const grow = Math.min(1, (time - litAt) / 4.5), e = grow * grow * (3 - 2 * grow);
        const [sx, sy] = at(STATUE.x, STATUE.y);
        const rx = STATUE.rx * geo.dw * (0.35 + 0.95 * e), ry = STATUE.ry * geo.dh * (0.35 + 0.85 * e);
        mctx.globalAlpha = 0.9 * e; mctx.drawImage(soft, sx - rx, sy - ry, rx * 2, ry * 2);
        mctx.globalAlpha = 0.35 * e; mctx.drawImage(soft, sx - rx * 1.7, sy - ry * 1.4, rx * 3.4, ry * 2.8);
        mctx.globalAlpha = 1;
      }

      // 2) the lit photo through the mask
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      if (img.complete && img.naturalWidth) {
        ctx.drawImage(img, geo.ox, geo.oy, geo.dw, geo.dh);
        ctx.globalCompositeOperation = "destination-in";
        ctx.drawImage(mask, 0, 0, w, h);
        ctx.globalCompositeOperation = "source-over";
        // warm candle-light over the statue
        const [sx, sy] = at(STATUE.x, STATUE.y), e = lit ? Math.min(1, (time - litAt) / 4.5) : 0;
        const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, geo.dh * 0.3);
        halo.addColorStop(0, `rgba(255,200,120,${0.16 * e})`); halo.addColorStop(1, "rgba(255,200,120,0)");
        ctx.globalCompositeOperation = "soft-light"; ctx.fillStyle = halo; ctx.fillRect(sx - geo.dh * 0.3, sy - geo.dh * 0.3, geo.dh * 0.6, geo.dh * 0.6);
      }

      // 3) the smoke itself: thin, translucent, widening as it climbs
      ctx.globalCompositeOperation = "screen";
      // drawn in short runs of a few segments (alpha and width change slowly along the thread),
      // so a frame makes ~250 stroke calls instead of ~1500
      ctx.lineCap = "butt"; ctx.lineJoin = "round";
      const RUN = 5;
      for (const s of strands) {
        const pts = s.pts;
        for (let i = 1; i < pts.length; i += RUN) {
          const end = Math.min(pts.length - 1, i + RUN - 1), m = pts[Math.min(pts.length - 1, i + (RUN >> 1))];
          const fade = Math.min(1, m.age * 3) * (1 - m.age / LIFE) ** 1.3;
          if (fade <= 0.002) continue;
          const wd = (0.7 + m.age * 2.6) * Math.max(0.8, k);
          ctx.beginPath(); ctx.moveTo(pts[i - 1].x, pts[i - 1].y);
          for (let j = i; j <= end; j++) ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(214,220,228,${0.065 * fade})`; ctx.lineWidth = wd * 4; ctx.stroke();
          ctx.strokeStyle = `rgba(236,240,245,${(0.26 - Math.min(0.1, m.age * 0.06)) * fade})`; ctx.lineWidth = wd; ctx.stroke();
        }
      }
      ctx.globalCompositeOperation = "source-over";

      // 4) the incense: a small brass bowl of sand, the bare bamboo foot, the dark masala coat,
      //    a smouldering ring and a cap of grey ash — in the scene's dim light, lit only by its own ember.
      drawIncense(bx, by, k, stick, tipX, tipY);
    };

    const drawIncense = (bx: number, by: number, k: number, stick: number, tipX: number, tipY: number) => {
      const L = stick, dx = (tipX - bx) / L, dy = (tipY - by) / L, nx = -dy, ny = dx; // n points right
      const P = (t: number, s = 0) => [bx + dx * L * t + nx * s, by + dy * L * t + ny * s] as const;
      const quad = (t0: number, t1: number, r0: number, r1: number) => {
        ctx.beginPath(); ctx.moveTo(...P(t0, -r0)); ctx.lineTo(...P(t1, -r1)); ctx.lineTo(...P(t1, r1)); ctx.lineTo(...P(t0, r0)); ctx.closePath();
      };
      const across = (t: number, r: number, stops: [number, string][]) => {
        const [x0, y0] = P(t, -r), [x1, y1] = P(t, r); const g = ctx.createLinearGradient(x0, y0, x1, y1);
        for (const [o, c] of stops) g.addColorStop(o, c); return g;
      };
      const along = (t0: number, t1: number, stops: [number, string][]) => {
        const [x0, y0] = P(t0), [x1, y1] = P(t1); const g = ctx.createLinearGradient(x0, y0, x1, y1);
        for (const [o, c] of stops) g.addColorStop(o, c); return g;
      };
      // a slow, uneven smoulder — never a blink
      const glow = 0.78 + Math.sin(time * 1.3) * 0.1 + Math.sin(time * 3.7 + 1) * 0.07 + Math.sin(time * 9.1) * 0.03;
      const px = (v: number) => Math.max(0.6, v);
      const coatR = px(1.35 * k), bambooR = px(0.6 * k), ashR = coatR * 1.08;
      const T_COAT = 0.22, T_EMBER = 0.925, T_ASH = 0.94;

      // bowl
      const hw = 12 * k, rim = 3.4 * k, deep = 6.5 * k;
      ctx.save(); ctx.translate(bx + 3 * k, by + deep * 0.95); ctx.scale(1, 0.26);
      const shd = ctx.createRadialGradient(0, 0, 0, 0, 0, hw * 1.7);
      shd.addColorStop(0, "rgba(0,0,0,.6)"); shd.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = shd; ctx.beginPath(); ctx.arc(0, 0, hw * 1.7, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      const brass = ctx.createLinearGradient(bx - hw, 0, bx + hw, 0);
      brass.addColorStop(0, "#2e200c"); brass.addColorStop(0.28, "#7a5c2a"); brass.addColorStop(0.42, "#9b7a3c"); brass.addColorStop(0.7, "#3f2d12"); brass.addColorStop(1, "#140d05");
      ctx.fillStyle = brass; ctx.beginPath(); ctx.moveTo(bx - hw, by);
      ctx.bezierCurveTo(bx - hw * 0.98, by + deep * 1.25, bx + hw * 0.98, by + deep * 1.25, bx + hw, by);
      ctx.ellipse(bx, by, hw, rim, 0, 0, Math.PI, true); ctx.fill();
      const sand = ctx.createRadialGradient(bx - hw * 0.2, by - rim * 0.3, 0, bx, by, hw);
      sand.addColorStop(0, "#5b5246"); sand.addColorStop(1, "#2a251f");
      ctx.fillStyle = sand; ctx.beginPath(); ctx.ellipse(bx, by, hw * 0.88, rim * 0.76, 0, 0, Math.PI * 2); ctx.fill();
      for (const f of flakes) { // fallen ash in the sand
        const fx = bx + Math.cos(f.a) * hw * 0.8 * f.r, fy = by + Math.sin(f.a) * rim * 0.65 * f.r, fs = px((0.35 + f.l * 0.55) * k);
        ctx.fillStyle = `rgba(${130 + f.l * 40 | 0},${126 + f.l * 38 | 0},${118 + f.l * 34 | 0},${0.2 + f.l * 0.2})`;
        ctx.beginPath(); ctx.ellipse(fx, fy, fs, fs * 0.45, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.lineWidth = px(1.1 * k);
      const lip = ctx.createLinearGradient(bx - hw, 0, bx + hw, 0);
      lip.addColorStop(0, "#5a4320"); lip.addColorStop(0.32, "#c9a560"); lip.addColorStop(0.55, "#7d602c"); lip.addColorStop(1, "#24190a");
      ctx.strokeStyle = lip; ctx.beginPath(); ctx.ellipse(bx, by, hw, rim, 0, 0, Math.PI * 2); ctx.stroke();

      // bare bamboo foot, rising out of the sand
      quad(0, T_COAT + 0.01, bambooR, bambooR * 0.92);
      ctx.fillStyle = across(0.1, bambooR, [[0, "#a7864f"], [0.45, "#7a5e34"], [1, "#2e2210"]]); ctx.fill();

      // masala coat: tapers onto the bamboo, near-black with a faint warm sheen on the statue side
      quad(T_COAT, T_COAT + 0.03, bambooR, coatR); ctx.fillStyle = across(T_COAT, coatR, [[0, "#3c2416"], [0.4, "#24150c"], [1, "#0b0604"]]); ctx.fill();
      quad(T_COAT + 0.03, T_EMBER, coatR, coatR * 0.96);
      ctx.fillStyle = across(0.6, coatR, [[0, "#3e2617"], [0.3, "#2b1a10"], [0.65, "#170d07"], [1, "#070403"]]); ctx.fill();
      const gs = px(0.55 * k);
      for (const g of grains) { // the powder's grain
        const [gx, gy] = P(g.t, g.s * coatR * 0.8);
        ctx.fillStyle = g.l > 0.55 ? `rgba(120,82,52,${0.25 + g.l * 0.25})` : "rgba(0,0,0,.45)";
        ctx.fillRect(gx - gs / 2, gy - gs / 2, gs, gs);
      }
      // the ember's warmth creeping down the coat
      ctx.globalCompositeOperation = "screen";
      quad(T_EMBER - 0.09, T_EMBER, coatR, coatR * 0.96);
      ctx.fillStyle = along(T_EMBER - 0.09, T_EMBER, [[0, "rgba(255,90,25,0)"], [1, `rgba(255,95,30,${0.45 * glow})`]]); ctx.fill();
      ctx.globalCompositeOperation = "source-over";

      // ash cap: pale grey, slightly swollen and ragged, darker where it's thin
      const N = ashJit.length, side = (sgn: number) => ashJit.map(([a, b], i) => {
        const t = T_EMBER + ((1 - 0.012 - T_EMBER) * i) / (N - 1);
        return P(t, sgn * ashR * (0.92 + (sgn < 0 ? a : b) * 0.16) * (i === N - 1 ? 0.8 : 1));
      });
      const left = side(-1), right = side(1).reverse();
      ctx.beginPath(); ctx.moveTo(...left[0]); for (const p of left) ctx.lineTo(...p);
      ctx.quadraticCurveTo(...P(1.006), ...right[0]); for (const p of right) ctx.lineTo(...p); ctx.closePath();
      ctx.fillStyle = across(0.97, ashR, [[0, "#c9c4bb"], [0.35, "#a8a29a"], [0.75, "#6f6a64"], [1, "#3f3c38"]]); ctx.fill();
      ctx.fillStyle = along(T_EMBER, T_ASH + 0.035, [[0, `rgba(255,96,28,${0.85 * glow})`], [0.35, `rgba(220,80,30,${0.3 * glow})`], [1, "rgba(200,70,30,0)"]]); ctx.fill();
      ctx.strokeStyle = "rgba(60,56,52,.5)"; ctx.lineWidth = px(0.35 * k); // hairline cracks
      for (const [t, s0, s1] of [[0.955, -0.9, 0.3], [0.972, -0.2, 0.9], [0.986, -0.8, 0.1]] as const) {
        ctx.beginPath(); ctx.moveTo(...P(t, s0 * ashR)); ctx.lineTo(...P(t + 0.003, s1 * ashR)); ctx.stroke();
      }

      // the smouldering ring where coal meets ash
      // (deep red at the coal, hot orange in the middle, dulling into the ash — not a flat stripe)
      quad(T_EMBER - 0.006, T_ASH, coatR * 1.01, ashR * 0.97);
      ctx.fillStyle = along(T_EMBER - 0.006, T_ASH, [[0, "rgba(110,22,6,.9)"], [0.4, `rgba(255,${110 + 70 * glow | 0},40,${0.75 + 0.25 * glow})`], [0.65, `rgba(230,${70 + 40 * glow | 0},25,.85)`], [1, "rgba(150,110,95,.2)"]]); ctx.fill();
      ctx.globalCompositeOperation = "multiply"; // the far side of the ring falls into shadow
      quad(T_EMBER - 0.006, T_ASH, coatR * 1.01, ashR * 0.97);
      ctx.fillStyle = across(T_EMBER, coatR, [[0, "#fff"], [0.5, "#e8d8d0"], [1, "#4a3a34"]]); ctx.fill();
      ctx.globalCompositeOperation = "source-over";
      const fl = px(0.45 * k); // two hot flecks breathing on their own rhythm
      for (const [s, ph] of [[-0.45, 0], [0.3, 2.1]] as const) {
        const [fx, fy] = P(T_EMBER + 0.008, s * coatR);
        ctx.fillStyle = `rgba(255,225,150,${0.35 + 0.45 * (0.5 + 0.5 * Math.sin(time * 2.3 + ph))})`;
        ctx.beginPath(); ctx.arc(fx, fy, fl, 0, Math.PI * 2); ctx.fill();
      }

      // a small, soft halo — light thrown on the air and the stick, not a ball of fire
      const [ex, ey] = P(T_EMBER + 0.008);
      ctx.globalCompositeOperation = "screen";
      const hr = 11 * k * (0.9 + glow * 0.15);
      const halo = ctx.createRadialGradient(ex, ey, 0, ex, ey, hr);
      halo.addColorStop(0, `rgba(255,150,70,${0.42 * glow})`); halo.addColorStop(0.25, `rgba(255,100,35,${0.16 * glow})`); halo.addColorStop(1, "rgba(255,80,20,0)");
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(ex, ey, hr, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = "source-over";
    };

    const ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting; last = performance.now();
      if (!lit && e.intersectionRatio > 0.35) { lit = true; litAt = time; }
    }, { threshold: [0, 0.35, 0.6] });
    io.observe(el);

    if (reduce) {
      lit = true; litAt = -10;
      const still = () => { for (let i = 0; i < 200; i++) frame(1 / 30); };
      if (img.complete) still(); else img.addEventListener("load", still, { once: true });
      return () => { ro.disconnect(); io.disconnect(); };
    }
    for (let i = 0; i < 190; i++) { const t = tip(); step(1 / 30, t.tipX, t.tipY); } // start with a full plume
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      frame(dt);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ containerType: "size" }}>
      {/* the photo box keeps the photo's 4:3 shape; its sides and bottom melt into the navy */}
      <div ref={box} className="shrine-box">
        <Image ref={photo} src={SRC} alt="Stone Buddha statue among bamboo" fill sizes="(min-width:1024px) 60vw, 280vw"
          className="object-cover brightness-[.36] saturate-[.8]" />
        <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full hidden md:block" />
      </div>
      <div className="absolute inset-0 md:hidden bg-[rgba(0,16,42,.62)]" />
      {/* shade under the two text columns so they read cleanly over the photo */}
      <div className="absolute inset-0 hidden lg:block bg-[linear-gradient(90deg,rgba(0,16,42,.75)_0%,rgba(0,16,42,0)_30%,rgba(0,16,42,0)_62%,rgba(0,16,42,.85)_78%)]" />
    </div>
  );
}
