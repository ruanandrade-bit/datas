import type { RefObject } from "react";

export function ConfettiCanvas({ canvasRef }: { canvasRef: RefObject<HTMLCanvasElement | null> }) {
  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[9999]" />;
}
