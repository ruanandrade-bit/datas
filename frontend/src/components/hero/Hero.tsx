interface HeroProps {
  todayCount: number;
  weekCount: number;
  memberCount: number;
}

export function Hero({ todayCount, weekCount, memberCount }: HeroProps) {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pb-20 pt-[120px] text-center">
      <div className="animate-hero-glow-pulse pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.12)_0%,transparent_70%)]" />

      <div className="animate-fade-down mb-8 inline-flex items-center gap-2 rounded-full border border-neon-purple/25 bg-neon-purple/12 px-5 py-2 text-[13px] font-medium text-[#c4b5fd]">
        <div className="h-2 w-2 animate-dot-pulse rounded-full bg-neon-green" />
        Calendário Atualizado
      </div>

      <h1
        className="animate-fade-down mb-5 text-[clamp(40px,7vw,80px)] font-black leading-[1.05] tracking-[-2px]"
        style={{ animationDelay: "0.1s" }}
      >
        Nunca esqueça uma
        <br />
        <span className="gradient-text">data especial</span>
      </h1>

      <p className="animate-fade-down max-w-[500px] text-lg leading-relaxed text-text-sub" style={{ animationDelay: "0.2s" }}>
        Aniversários, admissões e celebrações profissionais do nosso time — tudo num só lugar.
      </p>

      <div className="animate-fade-down mt-12 flex gap-8" style={{ animationDelay: "0.4s" }}>
        <Stat value={todayCount} label="Hoje" colorClass="text-neon-green" glow="0 0 40px rgba(0,255,136,0.2)" />
        <Stat value={weekCount} label="Esta semana" colorClass="text-neon-pink" glow="0 0 40px rgba(255,45,120,0.25)" />
        <Stat value={memberCount} label="Membros" colorClass="text-neon-blue" glow="0 0 40px rgba(0,180,255,0.25)" />
      </div>

      <div className="animate-scroll-bounce absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-text-dim">
        <span>Scroll</span>
        <div className="h-6 w-6 rotate-45 border-b-2 border-r-2 border-text-dim" />
      </div>
    </section>
  );
}

function Stat({ value, label, colorClass, glow }: { value: number; label: string; colorClass: string; glow: string }) {
  return (
    <div className="text-center">
      <div className={`font-mono-display text-[48px] font-black leading-none ${colorClass}`} style={{ textShadow: glow }}>
        {value}
      </div>
      <div className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-text-dim">{label}</div>
    </div>
  );
}
