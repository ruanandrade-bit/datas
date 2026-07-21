import { GRADIENTS, MONTHS_FULL } from "../../lib/constants";
import { daysUntil, fmtFull, initials } from "../../lib/dateUtils";
import type { Member } from "../../lib/types";
import { SpecialCard } from "./SpecialCard";
import { SectionTitle } from "../ui/SectionTitle";

interface BirthdaysByMonthProps {
  members: Member[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export function BirthdaysByMonth({ members, onEdit, onDelete }: BirthdaysByMonthProps) {
  const byMonth = new Map<number, { member: Member; index: number }[]>();
  members.forEach((member, index) => {
    if (!member.bday) return;
    const mo = Number(member.bday.split("-")[0]);
    const bucket = byMonth.get(mo) ?? [];
    bucket.push({ member, index });
    byMonth.set(mo, bucket);
  });

  const sortedMonths = [...byMonth.keys()].sort((a, b) => a - b);
  if (sortedMonths.length === 0) return null;

  return (
    <div className="mt-20">
      <SectionTitle>🎂 Aniversários do Time</SectionTitle>
      {sortedMonths.map((mo) => {
        const list = byMonth
          .get(mo)!
          .slice()
          .sort((a, b) => Number(a.member.bday!.split("-")[1]) - Number(b.member.bday!.split("-")[1]));

        return (
          <div key={mo} className="mt-8">
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-border bg-white/3 px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.12em] text-text-dim">
              🗓️ {MONTHS_FULL[mo - 1]}
            </div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-3">
              {list.map(({ member, index }, i) => {
                const [mmo, ddy] = member.bday!.split("-").map(Number);
                const days = daysUntil(mmo, ddy);
                const gradient = GRADIENTS[index % GRADIENTS.length]!;
                return (
                  <SpecialCard
                    key={member.id}
                    index={i}
                    accentColor={gradient[0]}
                    name={member.name}
                    dateFull={fmtFull(mmo, ddy)}
                    days={days}
                    avatar={
                      <div
                        className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-sm font-extrabold text-white"
                        style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
                      >
                        {initials(member.name)}
                      </div>
                    }
                    actions={
                      <div className="flex flex-shrink-0 gap-1">
                        <button
                          onClick={() => onEdit(member.id)}
                          title="Editar"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-sm transition-colors hover:bg-white/6"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => onDelete(member.id)}
                          title="Excluir"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-sm text-neon-red transition-colors hover:bg-white/6"
                        >
                          🗑️
                        </button>
                      </div>
                    }
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
