import { MONTHS_FULL } from "./constants";

export function daysUntil(m: number, d: number): number {
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  let x = new Date(t.getFullYear(), m - 1, d);
  if (x < t) x = new Date(t.getFullYear() + 1, m - 1, d);
  return Math.round((x.getTime() - t.getTime()) / 86400000);
}

export function nextMonth(m: number, d: number): number {
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  let x = new Date(t.getFullYear(), m - 1, d);
  if (x < t) x = new Date(t.getFullYear() + 1, m - 1, d);
  return x.getMonth();
}

export function fmtFull(m: number, d: number): string {
  return `${String(d).padStart(2, "0")} de ${MONTHS_FULL[m - 1]}`;
}

export function fmtShort(m: number, d: number): string {
  return `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}`;
}

export function tenureLabel(admissionISO: string): string {
  const [y, mo, d] = admissionISO.split("-").map(Number);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(y, mo - 1, d);
  let years = today.getFullYear() - start.getFullYear();
  let months = today.getMonth() - start.getMonth();
  if (today.getDate() < d) months--;
  if (months < 0) {
    years--;
    months += 12;
  }
  if (years < 0) return "menos de 1 mês";
  const yP = years > 0 ? `${years} ano${years !== 1 ? "s" : ""}` : "";
  const mP = months > 0 ? `${months} ${months !== 1 ? "meses" : "mês"}` : "";
  return [yP, mP].filter(Boolean).join(" e ") || "menos de 1 mês";
}

export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}
