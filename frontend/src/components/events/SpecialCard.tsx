import type { ReactNode } from "react";
import { Badge } from "./Badge";
import { CountdownRing } from "./CountdownRing";
import { useScrollReveal } from "../../hooks/useScrollReveal";

interface SpecialCardProps {
  accentColor: string;
  avatar: ReactNode;
  name: string;
  dateFull: string;
  days: number;
  index: number;
  actions?: ReactNode;
}

export function SpecialCard({ accentColor, avatar, name, dateFull, days, index, actions }: SpecialCardProps) {
  const { ref, inView } = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={{ animationDelay: `${index * 0.06}s` }}
      className={`relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-border bg-bg-card px-5 py-4 backdrop-blur-xl transition-all duration-300 ease-out hover:translate-x-1.5 hover:border-border-glow hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)] ${
        inView ? "animate-card-reveal" : "opacity-0"
      }`}
    >
      <div className="absolute inset-y-0 left-0 w-[3px] rounded" style={{ background: accentColor }} />
      {avatar}
      <div className="min-w-0 flex-1">
        <div className="mb-0.5 text-sm font-semibold">{name}</div>
        <div className="font-mono-display text-xs text-text-sub">{dateFull}</div>
      </div>
      {actions}
      {days === 0 ? <Badge days={0} /> : days <= 7 ? <Badge days={days} /> : <CountdownRing days={days} color={accentColor} />}
    </div>
  );
}
