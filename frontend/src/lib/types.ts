export interface Member {
  id: number;
  name: string;
  bday: string | null; // "MM-DD"
  admission: string | null; // "YYYY-MM-DD"
  createdAt: string;
  updatedAt: string;
}

export interface MemberInput {
  name: string;
  bday: string | null;
  admission: string | null;
}

export type EventType = "birthday" | "admission" | "holiday";

export type SpecialCategory = "ti" | "edu" | "psi" | "social" | "gestao" | "geral";

export interface SpecialDate {
  d: number;
  m: number;
  name: string;
  icon: string;
  cat: SpecialCategory;
  color: string;
}

export interface EventItem {
  type: EventType;
  name: string;
  icon: string;
  dateShort: string;
  dateFull: string;
  days: number;
  month: number; // 0-indexed month of the next occurrence
  mo: number; // 1-indexed month
  dy: number;
  memberId?: number;
  memberIndex?: number;
  tenure?: string;
  cat?: SpecialCategory;
  color?: string;
}
