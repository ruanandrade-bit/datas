import { useMemo } from "react";

interface Particle {
  id: number;
  size: number;
  left: number;
  color: string;
  duration: number;
  delay: number;
}

const COLORS = ["#8b5cf6", "#00b4ff", "#ff2d78", "#00ff88", "#ffc83d"];

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    size: Math.random() * 3 + 1,
    left: Math.random() * 100,
    color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 20,
  }));
}

export function ParticlesLayer() {
  const particles = useMemo(() => generateParticles(25), []);

  return (
    <>
      {particles.map((p) => (
        <div
          key={p.id}
          className="animate-particle-float pointer-events-none fixed z-0 rounded-full"
          style={{
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            left: `${p.left}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </>
  );
}
