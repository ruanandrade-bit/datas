export function SectionTitle({ children, className = "" }: { children: string; className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
      <h2 className="whitespace-nowrap text-sm font-bold uppercase tracking-[0.15em] text-text-sub">{children}</h2>
      <div className="h-px flex-1 bg-gradient-to-l from-border to-transparent" />
    </div>
  );
}
