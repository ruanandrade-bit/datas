import { GRADIENTS } from "../../lib/constants";
import { initials } from "../../lib/dateUtils";
import { categoryLabel } from "../../lib/constants";
import type { EventItem } from "../../lib/types";
import { Badge } from "./Badge";
import { CountdownRing } from "./CountdownRing";
import { useScrollReveal } from "../../hooks/useScrollReveal";

interface EventCardProps {
  event: EventItem;
  index: number;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
}

export function EventCard({ event, index, onEdit, onDelete }: EventCardProps) {
  const { ref, inView } = useScrollReveal<HTMLDivElement>();
  const isToday = event.days === 0;
  const isSoon = event.days > 0 && event.days <= 7;
  const isHoliday = event.type === "holiday";

  const gradient = GRADIENTS[(event.memberIndex ?? 0) % GRADIENTS.length]!;
  const holidayColor = event.color ?? "#8b5cf6";
  const ringColor = isToday ? "#00ff88" : isSoon ? "#ff8a00" : event.color ?? "#8b5cf6";

  const typeLabel =
    event.type === "birthday"
      ? "🎂 Aniversário"
      : event.type === "admission"
        ? `💼 Admissão${event.tenure ? " · " + event.tenure : ""}`
        : categoryLabel(event.cat!);

  return (
    <div
      ref={ref}
      style={{ animationDelay: `${index * 0.06}s` }}
      className={`group relative flex cursor-default items-center gap-4 overflow-hidden rounded-[18px] border p-5 backdrop-blur-xl transition-all duration-400 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_12px_50px_rgba(0,0,0,0.4)] ${
        inView ? "animate-card-reveal" : "opacity-0"
      } ${
        isToday
          ? "border-neon-green/30 bg-gradient-to-br from-neon-green/6 to-bg-card shadow-[0_0_40px_rgba(0,255,136,0.08)]"
          : isSoon
            ? "border-border border-l-[3px] border-l-neon-orange bg-bg-card hover:border-border-glow"
            : "border-border bg-bg-card hover:border-border-glow"
      }`}
    >
      {isToday && (
        <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-neon-green to-neon-cyan" />
      )}

      {!isHoliday && event.memberId != null && (
        <div className="absolute right-2.5 top-2.5 z-10 flex translate-x-2.5 gap-1 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100">
          <button
            onClick={() => onEdit?.(event.memberId!)}
            title="Editar"
            className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-transparent text-base transition-colors hover:bg-white/6"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete?.(event.memberId!)}
            title="Excluir"
            className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-transparent text-base text-neon-red transition-colors hover:bg-white/6"
          >
            🗑️
          </button>
        </div>
      )}

      <div className="relative z-[1] flex-shrink-0">
        {isHoliday ? (
          <div
            className="flex h-[54px] w-[54px] items-center justify-center rounded-2xl text-[26px] transition-transform duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-3"
            style={{ background: `linear-gradient(135deg, ${holidayColor}, ${holidayColor}88)` }}
          >
            {event.icon}
          </div>
        ) : (
          <div
            className="flex h-[54px] w-[54px] items-center justify-center rounded-2xl text-base font-extrabold text-white transition-transform duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-3"
            style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
          >
            {initials(event.name)}
          </div>
        )}
      </div>

      <div className="z-[1] min-w-0 flex-1">
        <div className="mb-1 text-base font-bold">{event.name}</div>
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-text-sub">
          <span>{event.dateFull}</span>
          <span className="h-[3px] w-[3px] flex-shrink-0 rounded-full bg-text-dim" />
          <span>{typeLabel}</span>
        </div>
      </div>

      <div className="z-[1] flex-shrink-0">
        {isToday || isSoon ? <Badge days={event.days} /> : <CountdownRing days={event.days} color={ringColor} />}
      </div>
    </div>
  );
}
