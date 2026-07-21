export type FilterValue = "all" | "birthday" | "admission" | "holiday";

const OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "✨ Todos" },
  { value: "birthday", label: "🎂 Aniversários" },
  { value: "admission", label: "💼 Admissões" },
  { value: "holiday", label: "🌟 Datas Especiais" },
];

interface FilterBarProps {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}

export function FilterBar({ value, onChange }: FilterBarProps) {
  return (
    <div className="sticky top-[60px] z-50 mb-10 flex flex-wrap justify-center gap-1.5 rounded-[20px] bg-bg/70 px-0 py-4 backdrop-blur-2xl">
      {OPTIONS.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`relative overflow-hidden rounded-full border px-6 py-2.5 text-[13px] font-semibold transition-all duration-300 ease-out ${
              active
                ? "border-transparent text-white shadow-[0_4px_25px_rgba(139,92,246,0.35)]"
                : "border-border text-text-sub hover:-translate-y-0.5 hover:border-border-glow hover:text-text"
            }`}
            style={active ? { background: "linear-gradient(135deg, #ff2d78, #8b5cf6, #00b4ff)" } : undefined}
          >
            <span className="relative z-[1]">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
