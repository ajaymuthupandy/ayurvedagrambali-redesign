/* A glossy drop of warm oil falls and spreads rings across a still surface. */
export default function OilDrop() {
  return (
    <div className="relative h-[120px] w-[110px] shrink-0" aria-hidden>
      <span className="oil-stream absolute left-1/2 top-0 h-[38px] w-[3px] -translate-x-1/2 rounded-full" />
      <span className="oil-drop absolute left-1/2 top-[30px] h-[16px] w-[12px] -translate-x-1/2" />
      <span className="oil-surface absolute bottom-0 left-1/2 h-[22px] w-[110px] -translate-x-1/2 rounded-[50%]" />
      {[0, 1, 2].map((k) => <span key={k} className="oil-ring absolute bottom-[4px] left-1/2 h-[14px] w-[24px] -translate-x-1/2 rounded-[50%]" style={{ animationDelay: `${k * 0.12}s` }} />)}
    </div>
  );
}
