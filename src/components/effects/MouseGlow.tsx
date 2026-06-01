"use client";

import { useMousePosition } from "@/hooks/useMousePosition";

export function MouseGlow() {
  const { x, y } = useMousePosition();

  return (
    <div
      className="fixed pointer-events-none z-[2] hidden lg:block transition-opacity duration-300"
      style={{
        left: x - 350,
        top: y - 350,
        width: 700,
        height: 700,
        background: `
          radial-gradient(circle at 35% 35%, rgba(var(--accent-cyan-rgb), 0.14) 0%, transparent 42%),
          radial-gradient(circle at 65% 65%, rgba(var(--accent-purple-rgb), 0.1) 0%, transparent 48%),
          radial-gradient(circle at 50% 50%, rgba(244, 114, 182, 0.04) 0%, transparent 55%)
        `,
      }}
      aria-hidden="true"
    />
  );
}
