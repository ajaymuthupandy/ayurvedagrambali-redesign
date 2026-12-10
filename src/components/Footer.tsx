"use client";
import Image from "next/image";
import { NAV, ADDRESS, SOCIAL } from "@/lib/site";
import { goTo } from "@/lib/scroll";

export default function Footer() {
  return (
    <footer className="bg-[var(--navy-deep)] text-[var(--ivory)] border-t border-white/10 lg:h-[var(--footer-h)] flex">
      <div className="wrap flex flex-col justify-center gap-4 py-7 lg:py-0">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
          <Image src="/img/logo-white.png" alt="Ayurvedagram Bali" width={1104} height={208} className="h-[40px] w-auto" />
          <nav className="flex flex-wrap gap-x-9 gap-y-2 text-[17px]" aria-label="Footer">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); goTo(n.id); }} className="hover:text-[var(--gold)] transition-colors">{n.label}</a>
            ))}
          </nav>
          <div className="flex gap-7 text-[17px]">
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener" className="hover:text-[var(--gold)] transition-colors">{s.label}</a>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-t hair-light pt-4 text-[16px] text-[var(--ivory)]/55">
          <span>{ADDRESS}</span>
          <span>© 2026 Ayurvedagram Bali</span>
        </div>
      </div>
    </footer>
  );
}
