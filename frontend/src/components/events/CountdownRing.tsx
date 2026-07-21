export function CountdownRing({ days, color }: { days: number; color: string }) {
  const r = 22;
  const circ = 2 * Math.PI * r;
  const pct = Math.max(0, 1 - days / 365);
  const offset = circ * (1 - pct);

  return (
    <div className="countdown-ring relative h-[52px] w-[52px] flex-shrink-0">
      <svg viewBox="0 0 52 52" className="h-full w-full">
        <circle className="track" cx="26" cy="26" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
        <circle
          className="progress"
          cx="26"
          cy="26"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <div
        className="absolute inset-0 flex flex-col items-center justify-center font-mono-display text-sm font-bold leading-none"
        style={{ color }}
      >
        {days}
        <span className="mt-0.5 text-[8px] font-medium uppercase tracking-wide text-text-dim">
          {days === 1 ? "dia" : "dias"}
        </span>
      </div>
    </div>
  );
}
