export function Badge({ days }: { days: number }) {
  if (days === 0) {
    return (
      <span className="animate-badge-pulse whitespace-nowrap rounded-full bg-neon-green px-3.5 py-1.5 font-mono-display text-[11px] font-bold tracking-wide text-[#062a15]">
        🎉 HOJE!
      </span>
    );
  }
  if (days <= 7) {
    return (
      <span className="whitespace-nowrap rounded-full bg-gradient-to-br from-neon-orange to-[#ffba08] px-3.5 py-1.5 font-mono-display text-[11px] font-bold tracking-wide text-[#2a1505]">
        {days <= 3 ? `Em ${days}d` : `Em ${days} dias`}
      </span>
    );
  }
  return null;
}
