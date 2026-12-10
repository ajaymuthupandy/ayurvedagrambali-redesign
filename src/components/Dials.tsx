import { STATS } from "@/lib/site";

/* Brass gauge dials: a burnished ring fills to each figure as it scrolls into view. */
export default function Dials() {
  const R = 46, C = 2 * Math.PI * R;
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-4 gap-x-[var(--gap)] gap-y-6">
      {STATS.map((s, i) => (
        <li key={s.label} className="flex flex-col items-center text-center" data-reveal>
          <div className="relative w-[clamp(110px,10vw,150px)] aspect-square">
            <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90 drop-shadow-[0_8px_14px_rgba(0,0,0,.45)]">
              <defs>
                <linearGradient id={`brass${i}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f3e0a6" /><stop offset=".35" stopColor="#c9a85c" />
                  <stop offset=".7" stopColor="#8a6a2a" /><stop offset="1" stopColor="#e6d4a4" />
                </linearGradient>
                <radialGradient id={`face${i}`} cx=".35" cy=".3" r=".8">
                  <stop offset="0" stopColor="#123a7a" /><stop offset="1" stopColor="#001433" />
                </radialGradient>
              </defs>
              <circle cx="60" cy="60" r="56" fill={`url(#face${i})`} stroke="rgba(255,255,255,.08)" />
              <circle cx="60" cy="60" r={R} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="9" />
              <circle cx="60" cy="60" r={R} fill="none" stroke={`url(#brass${i})`} strokeWidth="9" strokeLinecap="round"
                strokeDasharray={C} strokeDashoffset={C} data-dial={(C * (1 - s.n / 100)).toFixed(2)} />
              {Array.from({ length: 24 }, (_, k) => (
                <line key={k} x1="60" y1="8" x2="60" y2={k % 6 ? 11 : 14} stroke="rgba(230,212,164,.45)" strokeWidth="1" transform={`rotate(${k * 15} 60 60)`} />
              ))}
            </svg>
            <span className="absolute inset-0 grid place-items-center text-[clamp(28px,2.6vw,40px)] gold"><span><span data-count={s.n}>{s.n}</span>%</span></span>
          </div>
          <span className="mt-3 text-[16px] text-[var(--ivory)]/85 max-w-[16ch]">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}
