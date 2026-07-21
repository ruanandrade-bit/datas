import { useRef } from "react";
import { useMeshBackground } from "../../hooks/useMeshBackground";

export function MeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useMeshBackground(canvasRef);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
