"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface ParticleFieldProps {
  count?: number;
  className?: string;
}

function readAccentRgb() {
  const style = getComputedStyle(document.documentElement);
  return {
    cyan: style.getPropertyValue("--accent-cyan-rgb").trim() || "6, 182, 212",
    purple: style.getPropertyValue("--accent-purple-rgb").trim() || "139, 92, 246",
    pink: "244, 114, 182",
  };
}

export function ParticleField({ count = 45, className }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { cyan, purple, pink } = readAccentRgb();
    const isLight = theme === "light";
    const boost = isLight ? 0.5 : 1;

    let animationId: number;
    let pulse = 0;

    type Node = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: "cyan" | "purple" | "pink";
    };

    let nodes: Node[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const colorOf = (c: Node["color"], a: number) => {
      if (c === "purple") return `rgba(${purple}, ${a})`;
      if (c === "pink") return `rgba(${pink}, ${a})`;
      return `rgba(${cyan}, ${a})`;
    };

    const init = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const colors: Node["color"][] = ["cyan", "purple", "pink"];

      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5 - 0.08,
        size: Math.random() * 2.8 + 0.8,
        opacity: Math.random() * 0.6 + 0.25,
        color: colors[Math.floor(Math.random() * colors.length)]!,
      }));
    };

    const animate = () => {
      pulse += 0.018;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.42;

      nodes.forEach((n, i) => {
        const dx = n.x - cx;
        const dy = n.y - cy;
        const dist = Math.hypot(dx, dy) || 1;
        n.vx += (-dy / dist) * 0.00012;
        n.vy += (dx / dist) * 0.00012;
        n.vx *= 0.997;
        n.vy *= 0.997;
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0) n.x = w;
        if (n.x > w) n.x = 0;
        if (n.y < 0) n.y = h;
        if (n.y > h) n.y = 0;

        const shimmer = 0.55 + 0.45 * Math.sin(pulse + i * 0.35);
        const alpha = n.opacity * shimmer * boost;

        const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.size * 6);
        glow.addColorStop(0, colorOf(n.color, alpha * 0.35));
        glow.addColorStop(1, colorOf(n.color, 0));
        ctx.fillStyle = glow;
        ctx.fillRect(n.x - n.size * 6, n.y - n.size * 6, n.size * 12, n.size * 12);

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
        ctx.fillStyle = colorOf(n.color, alpha * 0.85);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.7})`;
        ctx.fill();

        nodes.slice(i + 1).forEach((n2) => {
          const ddx = n.x - n2.x;
          const ddy = n.y - n2.y;
          const linkDist = Math.hypot(ddx, ddy);
          if (linkDist < 160) {
            const strength = (1 - linkDist / 160) * alpha * 0.5;
            const lg = ctx.createLinearGradient(n.x, n.y, n2.x, n2.y);
            lg.addColorStop(0, colorOf(n.color, strength));
            lg.addColorStop(0.5, colorOf("purple", strength * 0.6));
            lg.addColorStop(1, colorOf(n2.color, strength));
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = lg;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    resize();
    init();
    animate();

    const onResize = () => {
      resize();
      init();
    };

    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
    };
  }, [count, theme]);

  return (
    <canvas
      ref={canvasRef}
      className={`particle-field-layer fixed inset-0 pointer-events-none z-[1] mix-blend-screen ${className ?? ""}`}
      aria-hidden="true"
    />
  );
}
