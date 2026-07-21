import { Button } from "../ui/Button";

export function ManageTeamPanel({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="relative mt-16 overflow-hidden rounded-3xl border border-neon-purple/15 bg-gradient-to-br from-neon-purple/6 to-neon-blue/4 p-8">
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue" />
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-lg font-extrabold">👥 Gerenciar Time</div>
        <Button variant="primary" onClick={onAdd}>
          ➕ Adicionar Membro
        </Button>
      </div>
      <p className="mb-4 text-sm text-text-sub">
        Adicione, edite ou remova membros passando o mouse nos cards acima. Os dados ficam salvos num banco
        compartilhado por todo o time.
      </p>
      <div className="flex items-center gap-1.5 text-xs text-text-dim">🗄️ Dados persistidos automaticamente no servidor</div>
    </div>
  );
}
