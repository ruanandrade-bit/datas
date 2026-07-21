import { useState, type FormEvent } from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { MONTHS_FULL } from "../../lib/constants";
import type { Member, MemberInput } from "../../lib/types";

interface MemberFormModalProps {
  mode: "add" | "edit";
  member?: Member;
  onClose: () => void;
  onSubmit: (input: MemberInput) => Promise<void>;
}

const inputClass =
  "w-full rounded-xl border border-border bg-white/4 px-4 py-3 text-sm font-medium outline-none transition-all focus:border-neon-purple focus:ring-[3px] focus:ring-neon-purple/15";

export function MemberFormModal({ mode, member, onClose, onSubmit }: MemberFormModalProps) {
  const [name, setName] = useState(member?.name ?? "");
  const [bdayDay, setBdayDay] = useState(member?.bday?.split("-")[1] ?? "");
  const [bdayMonth, setBdayMonth] = useState(member?.bday?.split("-")[0] ?? "");
  const [admission, setAdmission] = useState(member?.admission ?? "");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Informe o nome do membro");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({
        name: name.trim(),
        bday: bdayDay && bdayMonth ? `${bdayMonth}-${bdayDay}` : null,
        admission: admission || null,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao salvar membro");
      setSubmitting(false);
    }
  }

  return (
    <Modal onClose={onClose}>
      <h2 className="mb-6 flex items-center gap-3 text-[22px] font-extrabold">
        <span className="text-[28px]">{mode === "add" ? "➕" : "✏️"}</span>
        {mode === "add" ? "Novo Membro" : "Editar Membro"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-5">
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-text-sub">Nome</label>
          <input
            className={inputClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Fernanda Souza"
            autoFocus
          />
        </div>

        <div className="mb-5 grid grid-cols-2 gap-3">
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-text-sub">
              Dia do Aniversário
            </label>
            <select className={inputClass} value={bdayDay} onChange={(e) => setBdayDay(e.target.value)}>
              <option value="">Dia</option>
              {Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0")).map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-text-sub">
              Mês do Aniversário
            </label>
            <select className={inputClass} value={bdayMonth} onChange={(e) => setBdayMonth(e.target.value)}>
              <option value="">Mês</option>
              {MONTHS_FULL.map((m, i) => (
                <option key={m} value={String(i + 1).padStart(2, "0")}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-2">
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-text-sub">
            Data de Admissão (opcional)
          </label>
          <input
            type="date"
            className={inputClass}
            value={admission}
            onChange={(e) => setAdmission(e.target.value)}
          />
        </div>

        {error && <p className="mt-3 text-sm text-neon-red">⚠️ {error}</p>}

        <div className="mt-7 flex justify-end gap-2.5">
          <Button type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" disabled={submitting}>
            {submitting ? "Salvando…" : mode === "add" ? "➕ Adicionar" : "💾 Salvar"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
