import { useEffect, type RefObject } from "react";

interface Blob {
  x: number;
  y: number;
  r: number;
  color: string;
  vx: number;
  vy: number;
}

const BLOBS: Blob[] = [
  { x: 0.15, y: 0.2, r: 350, color: "rgba(139,92,246,0.10)", vx: 0.0003, vy: 0.0004 },
  { x: 0.85, y: 0.3, r: 300, color: "rgba(0,180,255,0.08)", vx: -0.0004, vy: 0.0003 },
  { x: 0.5, y: 0.8, r: 400, color: "rgba(255,45,120,0.07)", vx: 0.0002, vy: -0.0003 },
  { x: 0.3, y: 0.6, r: 250, color: "rgba(0,255,136,0.05)", vx: -0.0003, vy: -0.0002 },
];

export function useMeshBackground(canvasRef: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    function resize() {
      w = canvas!.width = window.innerWidth;
      h = canvas!.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    let frameId: number;
    function draw() {
      ctx!.clearRect(0, 0, w, h);
      t += 0.008;
      BLOBS.forEach((b) => {
        const bx = (b.x + Math.sin(t * (b.vx * 1000) + b.x * 10) * 0.08) * w;
        const by = (b.y + Math.cos(t * (b.vy * 1000) + b.y * 10) * 0.08) * h;
        const grad = ctx!.createRadialGradient(bx, by, 0, bx, by, b.r);
        grad.addColorStop(0, b.color);
        grad.addColorStop(1, "transparent");
        ctx!.fillStyle = grad;
        ctx!.fillRect(0, 0, w, h);
      });
      frameId = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameId);
    };
  }, [canvasRef]);
}
