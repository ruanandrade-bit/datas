import type { Member, MemberInput } from "./types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error ?? `Erro ${res.status} ao chamar a API`);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = {
  listMembers: () => request<Member[]>("/api/members"),
  createMember: (input: MemberInput) =>
    request<Member>("/api/members", { method: "POST", body: JSON.stringify(input) }),
  updateMember: (id: number, input: MemberInput) =>
    request<Member>(`/api/members/${id}`, { method: "PUT", body: JSON.stringify(input) }),
  deleteMember: (id: number) => request<void>(`/api/members/${id}`, { method: "DELETE" }),
};
