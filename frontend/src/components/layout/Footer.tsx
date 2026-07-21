export function Footer() {
  return (
    <footer className="mt-20 border-t border-border pb-8 pt-12 text-center">
      <p className="text-[13px] text-text-dim">
        Feito com <span className="animate-heartbeat inline-block text-neon-pink">❤️</span> para o time ·{" "}
        {new Date().getFullYear()}
      </p>
    </footer>
  );
}
