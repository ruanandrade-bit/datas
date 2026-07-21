import type { SpecialCategory, SpecialDate } from "./types";

export const MONTHS_FULL = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export const GRADIENTS: [string, string][] = [
  ["#ff2d78", "#ff6b9d"],
  ["#8b5cf6", "#a78bfa"],
  ["#00b4ff", "#38bdf8"],
  ["#00ff88", "#34d399"],
  ["#ffc83d", "#fbbf24"],
  ["#e040fb", "#c084fc"],
  ["#00ffe5", "#2dd4bf"],
  ["#ff5252", "#fb7185"],
];

export const SPECIAL: SpecialDate[] = [
  { d: 1, m: 4, name: "Dia do Profissional de TI", icon: "💻", cat: "ti", color: "#00b4ff" },
  { d: 19, m: 10, name: "Dia do Profissional de TI", icon: "🖥️", cat: "ti", color: "#00b4ff" },
  { d: 15, m: 7, name: "Dia do Programador", icon: "👨‍💻", cat: "ti", color: "#8b5cf6" },
  { d: 30, m: 11, name: "Dia da Segurança da Informação", icon: "🔒", cat: "ti", color: "#00ff88" },
  { d: 20, m: 4, name: "Dia do Pedagogo", icon: "📚", cat: "edu", color: "#ff6b9d" },
  { d: 15, m: 10, name: "Dia do Professor", icon: "🏫", cat: "edu", color: "#ff8a65" },
  { d: 6, m: 8, name: "Dia do Profissional de Educação", icon: "🎓", cat: "edu", color: "#e040fb" },
  { d: 27, m: 8, name: "Dia do Psicólogo", icon: "🧠", cat: "psi", color: "#7c4dff" },
  { d: 15, m: 5, name: "Dia do Assistente Social", icon: "🤝", cat: "social", color: "#ffc83d" },
  { d: 12, m: 3, name: "Dia do Assistente Social", icon: "🤝", cat: "social", color: "#ffc83d" },
  { d: 26, m: 7, name: "Dia do CEO / Diretor", icon: "👔", cat: "gestao", color: "#00ffe5" },
  { d: 9, m: 9, name: "Dia do Administrador", icon: "🏢", cat: "gestao", color: "#64ffda" },
  { d: 14, m: 11, name: "Dia do Empreendedor", icon: "🚀", cat: "gestao", color: "#ffd740" },
  { d: 8, m: 6, name: "Dia do Administrador de Empresas", icon: "📊", cat: "gestao", color: "#1de9b6" },
  { d: 8, m: 3, name: "Dia Internacional da Mulher", icon: "💜", cat: "geral", color: "#e040fb" },
  { d: 1, m: 5, name: "Dia do Trabalho", icon: "🛠️", cat: "geral", color: "#ff5252" },
  { d: 12, m: 6, name: "Dia dos Namorados", icon: "💕", cat: "geral", color: "#ff1744" },
  { d: 5, m: 8, name: "Dia Nacional da Saúde", icon: "❤️", cat: "geral", color: "#ff5252" },
  { d: 20, m: 11, name: "Dia da Consciência Negra", icon: "✊", cat: "geral", color: "#ffab40" },
  { d: 25, m: 12, name: "Natal", icon: "🎄", cat: "geral", color: "#43e97b" },
  { d: 1, m: 1, name: "Ano Novo", icon: "🎆", cat: "geral", color: "#ffc83d" },
];

export const CATEGORY_META: Record<SpecialCategory, { label: string; icon: string; bg: string; border: string }> = {
  ti: { label: "Tecnologia da Informação", icon: "💻", bg: "rgba(0,180,255,0.08)", border: "rgba(0,180,255,0.15)" },
  edu: { label: "Pedagoga / Educação", icon: "📚", bg: "rgba(255,107,157,0.08)", border: "rgba(255,107,157,0.15)" },
  psi: { label: "Psicóloga", icon: "🧠", bg: "rgba(124,77,255,0.08)", border: "rgba(124,77,255,0.15)" },
  social: { label: "Assistente Social", icon: "🤝", bg: "rgba(255,200,61,0.08)", border: "rgba(255,200,61,0.15)" },
  gestao: { label: "Gestão / CEO / Dono", icon: "👔", bg: "rgba(0,255,229,0.08)", border: "rgba(0,255,229,0.15)" },
  geral: { label: "Datas Comemorativas", icon: "🌟", bg: "rgba(255,82,82,0.08)", border: "rgba(255,82,82,0.15)" },
};

export function categoryLabel(cat: SpecialCategory): string {
  const labels: Record<SpecialCategory, string> = {
    ti: "💻 TI",
    edu: "📚 Educação",
    psi: "🧠 Psicologia",
    social: "🤝 Social",
    gestao: "👔 Gestão",
    geral: "🌟 Geral",
  };
  return labels[cat];
}
