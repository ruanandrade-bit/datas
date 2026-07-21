import { SPECIAL } from "./constants";
import { daysUntil, fmtFull, fmtShort, nextMonth, tenureLabel } from "./dateUtils";
import type { EventItem, Member } from "./types";

export function buildEvents(members: Member[]): EventItem[] {
  const events: EventItem[] = [];

  members.forEach((member, index) => {
    if (member.bday) {
      const [mo, dy] = member.bday.split("-").map(Number);
      events.push({
        type: "birthday",
        name: member.name,
        icon: "🎂",
        memberId: member.id,
        memberIndex: index,
        dateShort: fmtShort(mo, dy),
        dateFull: fmtFull(mo, dy),
        days: daysUntil(mo, dy),
        month: nextMonth(mo, dy),
        mo,
        dy,
      });
    }
    if (member.admission) {
      const [, mo, dy] = member.admission.split("-").map(Number);
      events.push({
        type: "admission",
        name: member.name,
        icon: "💼",
        memberId: member.id,
        memberIndex: index,
        dateShort: fmtShort(mo, dy),
        dateFull: fmtFull(mo, dy),
        days: daysUntil(mo, dy),
        month: nextMonth(mo, dy),
        mo,
        dy,
        tenure: tenureLabel(member.admission),
      });
    }
  });

  SPECIAL.forEach((special) => {
    events.push({
      type: "holiday",
      name: special.name,
      icon: special.icon,
      cat: special.cat,
      color: special.color,
      dateShort: fmtShort(special.m, special.d),
      dateFull: fmtFull(special.m, special.d),
      days: daysUntil(special.m, special.d),
      month: nextMonth(special.m, special.d),
      mo: special.m,
      dy: special.d,
    });
  });

  return events.sort((a, b) => a.days - b.days);
}

export function groupByMonth(events: EventItem[], currentMonth: number): { month: number; events: EventItem[] }[] {
  const groups = new Map<number, EventItem[]>();
  events.forEach((event) => {
    const bucket = groups.get(event.month) ?? [];
    bucket.push(event);
    groups.set(event.month, bucket);
  });

  return [...groups.entries()]
    .sort(([a], [b]) => ((a - currentMonth + 12) % 12) - ((b - currentMonth + 12) % 12))
    .map(([month, monthEvents]) => ({ month, events: monthEvents }));
}
