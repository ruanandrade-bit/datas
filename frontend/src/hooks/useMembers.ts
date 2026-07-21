import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api";
import type { Member, MemberInput } from "../lib/types";

interface UseMembersResult {
  members: Member[];
  loading: boolean;
  waking: boolean;
  error: string | null;
  addMember: (input: MemberInput) => Promise<void>;
  updateMember: (id: number, input: MemberInput) => Promise<void>;
  deleteMember: (id: number) => Promise<void>;
  reload: () => void;
}

const WAKE_HINT_DELAY_MS = 4000;

export function useMembers(): UseMembersResult {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [waking, setWaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const wakeTimer = setTimeout(() => {
      if (!cancelled) setWaking(true);
    }, WAKE_HINT_DELAY_MS);

    api
      .listMembers()
      .then((data) => {
        if (!cancelled) setMembers(data);
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        clearTimeout(wakeTimer);
        if (!cancelled) {
          setLoading(false);
          setWaking(false);
        }
      });

    return () => {
      cancelled = true;
      clearTimeout(wakeTimer);
    };
  }, [reloadToken]);

  const reload = useCallback(() => setReloadToken((t) => t + 1), []);

  const addMember = useCallback(async (input: MemberInput) => {
    const created = await api.createMember(input);
    setMembers((prev) => [...prev, created]);
  }, []);

  const updateMember = useCallback(async (id: number, input: MemberInput) => {
    const updated = await api.updateMember(id, input);
    setMembers((prev) => prev.map((m) => (m.id === id ? updated : m)));
  }, []);

  const deleteMember = useCallback(async (id: number) => {
    await api.deleteMember(id);
    setMembers((prev) => prev.filter((m) => m.id !== id));
  }, []);

  return { members, loading, waking, error, addMember, updateMember, deleteMember, reload };
}
