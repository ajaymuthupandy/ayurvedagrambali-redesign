"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { NAV, BOOK } from "@/lib/site";
import { goTo } from "@/lib/scroll";

/* Sticky header: always visible at the top of the screen. Sections and menu jumps are offset by
   --header-offset so nothing sits underneath it. The scroll handler runs once per frame at most. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 4);
      const line = window.innerHeight * 0.4;
      let cur = "";
      for (const n of NAV) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top <= line) cur = n.id;
      }
      setActive(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const nav = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => goTo(id), open ? 60 : 0);
  };

  return (
      <header
        className={`site-header sticky top-0 z-50 bg-[var(--ivory)] transition-shadow duration-500 ${scrolled ? "shadow-[0_10px_30px_-20px_rgba(0,26,69,.5)]" : ""}`}
        style={{ height: "var(--header-h)" }}
      >
        <div className="wrap flex h-full items-center justify-between gap-6">
          <a href="/" onClick={nav("home")} aria-label="Ayurvedagram Bali home" className="shrink-0">
            <Image src="/img/logo.png" alt="Ayurvedagram Bali" width={1104} height={208} priority className="h-[44px] w-auto" />
          </a>
          <nav className="hidden lg:flex items-center gap-10 text-[var(--navy)]" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={nav(n.id)} className="navlink" aria-current={active === n.id ? "true" : undefined}>
                {n.label}
              </a>
            ))}
            <a href={BOOK} target="_blank" rel="noopener" className="btn btn-navy" style={{ minHeight: 46 }}>
              Book now <span className="arr">→</span>
            </a>
          </nav>
          <button
            className="lg:hidden h-12 w-12 grid place-items-center rounded-full border border-[var(--navy)]/25"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-6">
              <span className={`absolute left-0 top-0 h-px w-6 bg-[var(--navy)] transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute left-0 bottom-0 h-px w-6 bg-[var(--navy)] transition-transform duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
        {open && (
          <div className="lg:hidden fixed inset-x-0 bottom-0 top-[var(--header-h)] bg-[var(--ivory)]">
            <nav className="wrap flex flex-col pt-4 text-[var(--navy)]" aria-label="Mobile">
              {NAV.map((n) => (
                <a key={n.id} href={`#${n.id}`} onClick={nav(n.id)} className="py-4 text-4xl border-b hair">{n.label}</a>
              ))}
              <a href={BOOK} target="_blank" rel="noopener" className="btn btn-navy mt-6 self-start">Book now</a>
            </nav>
          </div>
        )}
      </header>
  );
}
