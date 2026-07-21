import { useEffect, useRef, useState } from "react";
import { MeshBackground } from "./components/layout/MeshBackground";
import { StarsLayer } from "./components/layout/StarsLayer";
import { ParticlesLayer } from "./components/layout/ParticlesLayer";
import { ConfettiCanvas } from "./components/layout/ConfettiCanvas";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/hero/Hero";
import { FilterBar, type FilterValue } from "./components/filters/FilterBar";
import { SpotlightSection } from "./components/events/SpotlightSection";
import { MonthGroups } from "./components/events/MonthGroups";
import { Catalog } from "./components/events/Catalog";
import { BirthdaysByMonth } from "./components/events/BirthdaysByMonth";
import { ManageTeamPanel } from "./components/members/ManageTeamPanel";
import { MemberFormModal } from "./components/members/MemberFormModal";
import { DeleteConfirmModal } from "./components/members/DeleteConfirmModal";
import { Button } from "./components/ui/Button";
import { useMembers } from "./hooks/useMembers";
import { useEvents } from "./hooks/useEvents";
import { useConfetti } from "./hooks/useConfetti";
import { useToast } from "./hooks/useToast";
import type { Member, MemberInput } from "./lib/types";

type FormMode = { type: "add" } | { type: "edit"; member: Member } | null;

function App() {
  const { members, loading, waking, error, addMember, updateMember, deleteMember, reload } = useMembers();
  const events = useEvents(members);
  const { canvasRef: confettiRef, fire: fireConfetti } = useConfetti();
  const { showToast } = useToast();

  const [filter, setFilter] = useState<FilterValue>("all");
  const [formMode, setFormMode] = useState<FormMode>(null);
  const [deletingMember, setDeletingMember] = useState<Member | null>(null);

  const lastConfettiDateRef = useRef<string | null>(null);
  const todayCount = events.filter((e) => e.days === 0).length;
  const weekCount = events.filter((e) => e.days > 0 && e.days <= 7).length;

  useEffect(() => {
    if (todayCount === 0) return;
    const todayKey = new Date().toDateString();
    if (lastConfettiDateRef.current === todayKey) return;
    lastConfettiDateRef.current = todayKey;
    fireConfetti();
  }, [todayCount, fireConfetti]);

  const filteredEvents = filter === "all" ? events : events.filter((e) => e.type === filter);

  function openEditModal(id: number) {
    const member = members.find((m) => m.id === id);
    if (member) setFormMode({ type: "edit", member });
  }

  function openDeleteModal(id: number) {
    const member = members.find((m) => m.id === id);
    if (member) setDeletingMember(member);
  }

  async function handleSubmitMember(input: MemberInput) {
    if (formMode?.type === "edit") {
      await updateMember(formMode.member.id, input);
      showToast(`✅ ${input.name} atualizado com sucesso!`);
    } else {
      await addMember(input);
      showToast(`🎉 ${input.name} adicionado ao time!`);
    }
    setFormMode(null);
  }

  async function handleConfirmDelete() {
    if (!deletingMember) return;
    const name = deletingMember.name;
    await deleteMember(deletingMember.id);
    setDeletingMember(null);
    showToast(`🗑️ ${name} removido do time`);
  }

  return (
    <>
      <MeshBackground />
      <StarsLayer />
      <ParticlesLayer />
      <ConfettiCanvas canvasRef={confettiRef} />

      <Navbar />

      {formMode && (
        <MemberFormModal
          mode={formMode.type}
          member={formMode.type === "edit" ? formMode.member : undefined}
          onClose={() => setFormMode(null)}
          onSubmit={handleSubmitMember}
        />
      )}
      {deletingMember && (
        <DeleteConfirmModal
          memberName={deletingMember.name}
          onClose={() => setDeletingMember(null)}
          onConfirm={handleConfirmDelete}
        />
      )}

      <div className="relative z-[1]">
        <Hero todayCount={todayCount} weekCount={weekCount} memberCount={members.length} />

        <div className="mx-auto max-w-[1200px] px-6 pb-24">
          {loading ? (
            <div className="flex flex-col items-center gap-3 py-24 text-text-sub">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-neon-purple border-t-transparent" />
              <p>{waking ? "Acordando o servidor… isso pode levar até 1 minuto." : "Carregando dados do time…"}</p>
            </div>
          ) : error ? (
            <div className="mx-auto max-w-md rounded-2xl border border-neon-red/25 bg-neon-red/10 p-8 text-center">
              <p className="mb-4 text-sm text-text-sub">Não foi possível carregar os dados: {error}</p>
              <Button variant="danger" onClick={reload}>
                🔄 Tentar novamente
              </Button>
            </div>
          ) : (
            <>
              <FilterBar value={filter} onChange={setFilter} />
              <SpotlightSection events={filteredEvents} onEdit={openEditModal} onDelete={openDeleteModal} />
              <MonthGroups events={filteredEvents} onEdit={openEditModal} onDelete={openDeleteModal} />
              <Catalog events={events} />
              <BirthdaysByMonth members={members} onEdit={openEditModal} onDelete={openDeleteModal} />
              <ManageTeamPanel onAdd={() => setFormMode({ type: "add" })} />
            </>
          )}

          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
