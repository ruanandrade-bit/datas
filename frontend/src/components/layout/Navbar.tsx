import { useEffect, useMemo, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const today = useMemo(
    () => new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
    []
  );

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-[100] flex items-center justify-between border-b border-border px-8 py-4 backdrop-blur-2xl transition-colors duration-400 ${
        scrolled ? "bg-bg/92 shadow-[0_8px_40px_rgba(0,0,0,0.5)]" : "bg-bg/60"
      }`}
    >
      <div className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight">
        <div className="h-2.5 w-2.5 animate-dot-pulse rounded-full bg-neon-green shadow-[0_0_12px_var(--color-neon-green)]" />
        <span>Datas do Time</span>
      </div>
      <div className="rounded-full border border-border bg-white/5 px-4 py-1.5 font-mono-display text-[13px] text-text-sub">
        {today}
      </div>
    </nav>
  );
}
