"use client";
import type { ReactNode } from "react";
import { goTo } from "@/lib/scroll";

export default function Jump({ to, className = "", children }: { to: string; className?: string; children: ReactNode }) {
  return (
    <a href={`#${to}`} className={className} onClick={(e) => { e.preventDefault(); goTo(to); }}>
      {children}
    </a>
  );
}
