import type { EventItem } from "../../lib/types";
import { EventCard } from "./EventCard";

interface SpotlightSectionProps {
  events: EventItem[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export function SpotlightSection({ events, onEdit, onDelete }: SpotlightSectionProps) {
  const upcoming = events.filter((e) => e.days <= 30);

  return (
    <div className="relative mb-12 overflow-hidden rounded-3xl border border-neon-green/10 bg-gradient-to-br from-neon-green/4 to-neon-blue/4 p-8">
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-neon-green via-neon-cyan to-neon-blue" />
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-neon-green/10 px-4.5 py-2 text-[13px] font-bold text-neon-green">
          <div className="h-2 w-2 animate-dot-pulse rounded-full bg-neon-green shadow-[0_0_8px_var(--color-neon-green)]" />
          Próximos 30 dias
        </div>
        {upcoming.length > 0 && (
          <div className="font-mono-display text-[13px] text-text-dim">
            {upcoming.length} evento{upcoming.length > 1 ? "s" : ""}
          </div>
        )}
      </div>

      {upcoming.length > 0 ? (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(340px,1fr))] gap-3.5">
          {upcoming.map((event, i) => (
            <EventCard key={`${event.type}-${event.memberId ?? event.name}-${i}`} event={event} index={i} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      ) : (
        <p className="py-5 text-sm text-text-dim">Nenhum evento próximo para este filtro 🗓️</p>
      )}
    </div>
  );
}
