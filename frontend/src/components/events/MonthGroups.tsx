import { MONTHS_FULL } from "../../lib/constants";
import { groupByMonth } from "../../lib/events";
import type { EventItem } from "../../lib/types";
import { EventCard } from "./EventCard";
import { SectionTitle } from "../ui/SectionTitle";

interface MonthGroupsProps {
  events: EventItem[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export function MonthGroups({ events, onEdit, onDelete }: MonthGroupsProps) {
  const later = events.filter((e) => e.days > 30);
  if (later.length === 0) return null;

  const currentMonth = new Date().getMonth();
  const groups = groupByMonth(later, currentMonth);
  let cardIndex = 0;

  return (
    <div>
      <SectionTitle className="my-16">📆 Mais Adiante</SectionTitle>
      {groups.map(({ month, events: monthEvents }) => (
        <div key={month} className="mt-8">
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-border bg-white/3 px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.12em] text-text-dim">
            📅 {MONTHS_FULL[month]}
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(340px,1fr))] gap-3.5">
            {monthEvents.map((event) => {
              const idx = cardIndex++;
              return (
                <EventCard
                  key={`${event.type}-${event.memberId ?? event.name}-${idx}`}
                  event={event}
                  index={idx}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
