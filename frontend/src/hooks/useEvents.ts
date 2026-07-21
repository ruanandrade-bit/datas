import { useMemo } from "react";
import { buildEvents } from "../lib/events";
import type { EventItem, Member } from "../lib/types";

export function useEvents(members: Member[]): EventItem[] {
  return useMemo(() => buildEvents(members), [members]);
}
