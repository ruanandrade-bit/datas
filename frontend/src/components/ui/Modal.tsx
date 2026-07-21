import { useEffect, type MouseEvent, type ReactNode } from "react";

interface ModalProps {
  onClose: () => void;
  maxWidth?: string;
  children: ReactNode;
}

export function Modal({ onClose, maxWidth = "520px", children }: ModalProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    function handleKeydown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeydown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeydown);
    };
  }, [onClose]);

  function handleOverlayClick(e: MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-5 backdrop-blur-md animate-modal-fade-in"
      onClick={handleOverlayClick}
    >
      <div
        className="relative w-full rounded-3xl border border-border-glow bg-bg-card-solid p-9 shadow-2xl animate-modal-slide-up"
        style={{ maxWidth }}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-[10px] text-2xl text-text-sub transition-colors hover:bg-white/6 hover:text-text"
          aria-label="Fechar"
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
}
