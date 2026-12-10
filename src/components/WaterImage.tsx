"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

/* The hero photo rendered through a small WebGL shader: the pool shimmers on its own and
   ripples where the visitor moves or clicks. The plain image stays underneath as a fallback. */
const VERT = `attribute vec2 p; varying vec2 v; void main(){ v = vec2(p.x*.5+.5, .5-p.y*.5); gl_Position = vec4(p,0.,1.); }`;
const FRAG = `precision mediump float;
uniform sampler2D t; uniform vec2 res; uniform vec2 img; uniform float time; uniform vec4 rip[8];
varying vec2 v;
void main(){
  vec2 uv = v;
  float rs = res.x/res.y, ri = img.x/img.y;
  vec2 s = rs > ri ? vec2(1., ri/rs) : vec2(rs/ri, 1.);
  vec2 d = vec2(0.);
  float m = smoothstep(.48, .78, uv.y);
  d += m * vec2(sin(uv.y*70. + time*1.7)*.0016 + sin(uv.x*23. - time*.9)*.0012, cos(uv.x*45. + time*1.3)*.0022);
  float shine = 0.;
  for (int i = 0; i < 8; i++) {
    vec4 r = rip[i];
    float age = time - r.z;
    if (age < 0. || age > 4.5) continue;
    vec2 q = (uv - r.xy) * vec2(rs, 1.);
    float dist = length(q);
    float w = sin(dist*70. - age*10.) * exp(-dist*5.5) * exp(-age*1.05) * r.w;
    d += (q/(dist+1e-4)) * w * .011;
    shine += w;
  }
  vec2 cuv = (uv - .5) * s + .5 + d;
  vec3 c = texture2D(t, cuv).rgb;
  c += m * .035 * sin(uv.x*28. + time + uv.y*18.) * sin(uv.y*46. - time*1.2);
  c += shine * .05;
  gl_FragColor = vec4(c, 1.);
}`;

export default function WaterImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current; if (!cv) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    const sh = (type: number, code: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = U("res"), uImg = U("img"), uTime = U("time"), uRip = U("rip");
    const ripples = new Float32Array(8 * 4).fill(-10);
    let ri = 0, raf = 0, visible = true, ready = false;
    const t0 = performance.now();
    const now = () => (performance.now() - t0) / 1000;
    const add = (x: number, y: number, s: number) => { ripples.set([x, y, now(), s], (ri++ % 8) * 4); };

    const tex = gl.createTexture();
    const im = new window.Image();
    im.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      gl.uniform2f(uImg, im.naturalWidth, im.naturalHeight);
      ready = true; cv.style.opacity = "1";
    };
    im.src = src;

    const size = () => {
      const r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.max(1, Math.round(r.width * dpr)); cv.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(uRes, cv.width, cv.height);
    };
    size();
    const ro = new ResizeObserver(size); ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(cv);

    let lastMove = 0;
    const host = cv.closest("section") ?? cv;
    const pos = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
    const move = (e: PointerEvent) => { const t = performance.now(); if (t - lastMove < 110) return; lastMove = t; const [x, y] = pos(e); add(x, y, 0.55); };
    const down = (e: PointerEvent) => { const [x, y] = pos(e); add(x, y, 1.4); };
    host.addEventListener("pointermove", move as EventListener);
    host.addEventListener("pointerdown", down as EventListener);
    const auto = window.setInterval(() => { if (visible) add(0.35 + Math.random() * 0.5, 0.72 + Math.random() * 0.2, 0.7); }, 2600);

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible || !ready) return;
      gl.uniform1f(uTime, now()); gl.uniform4fv(uRip, ripples);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf); window.clearInterval(auto); ro.disconnect(); io.disconnect();
      host.removeEventListener("pointermove", move as EventListener); host.removeEventListener("pointerdown", down as EventListener);
    };
  }, [src]);

  return (
    <>
      <Image src={src} alt={alt} fill priority sizes="(min-width:1024px) 125vw, 450vw" quality={85} className={`object-cover ${className}`} />
      <canvas ref={canvas} aria-hidden className={`absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700 ${className}`} />
    </>
  );
}
