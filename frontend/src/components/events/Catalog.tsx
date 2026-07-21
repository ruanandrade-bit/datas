import { CATEGORY_META } from "../../lib/constants";
import type { EventItem, SpecialCategory } from "../../lib/types";
import { SpecialCard } from "./SpecialCard";
import { SectionTitle } from "../ui/SectionTitle";

const CATEGORY_ORDER: SpecialCategory[] = ["ti", "edu", "psi", "social", "gestao", "geral"];

export function Catalog({ events }: { events: EventItem[] }) {
  const holidays = events.filter((e) => e.type === "holiday");

  return (
    <div className="mt-20">
      <SectionTitle>📋 Catálogo de Datas Profissionais</SectionTitle>
      {CATEGORY_ORDER.map((catKey) => {
        const meta = CATEGORY_META[catKey];
        const dates = holidays.filter((e) => e.cat === catKey).sort((a, b) => (a.mo === b.mo ? a.dy - b.dy : a.mo - b.mo));
        if (dates.length === 0) return null;

        return (
          <div key={catKey} className="mt-12">
            <div className="mb-4.5 flex items-center gap-3.5 border-b border-border pb-3.5">
              <div
                className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl border text-xl"
                style={{ background: meta.bg, borderColor: meta.border }}
              >
                {meta.icon}
              </div>
              <h3 className="text-lg font-bold tracking-tight">{meta.label}</h3>
              <span className="ml-auto rounded-full border border-border bg-white/4 px-3 py-1 font-mono-display text-xs text-text-dim">
                {dates.length} data{dates.length > 1 ? "s" : ""}
              </span>
            </div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-3">
              {dates.map((event, i) => (
                <SpecialCard
                  key={`${event.name}-${event.mo}-${event.dy}`}
                  index={i}
                  accentColor={event.color!}
                  dateFull={event.dateFull}
                  name={event.name}
                  days={event.days}
                  avatar={
                    <div
                      className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-2xl"
                      style={{ background: `${event.color}12` }}
                    >
                      {event.icon}
                    </div>
                  }
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
