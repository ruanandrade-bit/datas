import { useState } from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";

interface DeleteConfirmModalProps {
  memberName: string;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

export function DeleteConfirmModal({ memberName, onClose, onConfirm }: DeleteConfirmModalProps) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleConfirm() {
    setDeleting(true);
    setError(null);
    try {
      await onConfirm();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao remover membro");
      setDeleting(false);
    }
  }

  return (
    <Modal onClose={onClose} maxWidth="420px">
      <div className="py-2.5 text-center">
        <span className="mb-4 block text-5xl">⚠️</span>
        <p className="text-[15px] text-text-sub">Tem certeza que quer remover</p>
        <p className="text-lg font-bold text-text">{memberName}</p>
        <p className="mt-2 text-[15px] text-text-sub">do time?</p>
        {error && <p className="mt-3 text-sm text-neon-red">⚠️ {error}</p>}
      </div>
      <div className="mt-7 flex justify-center gap-2.5">
        <Button onClick={onClose}>Cancelar</Button>
        <Button variant="danger" onClick={handleConfirm} disabled={deleting}>
          {deleting ? "Removendo…" : "🗑️ Remover"}
        </Button>
      </div>
    </Modal>
  );
}
