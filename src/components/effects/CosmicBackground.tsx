"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMousePosition } from "@/hooks/useMousePosition";

function readAccentRgb() {
  const style = getComputedStyle(document.documentElement);
  return {
    cyan: style.getPropertyValue("--accent-cyan-rgb").trim() || "6, 182, 212",
    purple: style.getPropertyValue("--accent-purple-rgb").trim() || "139, 92, 246",
    pink: "244, 114, 182",
    indigo: "99, 102, 241",
  };
}

export function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const { x: mouseX, y: mouseY } = useMousePosition();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = readAccentRgb();
    const isLight = theme === "light";
    const intensity = isLight ? 0.55 : 1;

    let animationId: number;
    let time = 0;
    let smoothMouse = { x: 0, y: 0 };

    type Star = {
      x: number;
      y: number;
      layer: 0 | 1 | 2;
      size: number;
      opacity: number;
      twinkleSpeed: number;
      phase: number;
      hue: number;
    };

    type SpiralParticle = {
      arm: number;
      dist: number;
      angleOffset: number;
      size: number;
      brightness: number;
    };

    type ShootingStar = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
    };

    type ConstellationLink = { a: number; b: number };

    let stars: Star[] = [];
    let spiral: SpiralParticle[] = [];
    let shootingStars: ShootingStar[] = [];
    let constellationLinks: ConstellationLink[] = [];
    let nextShootingStar = reducedMotion ? Infinity : 120 + Math.random() * 180;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const init = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      const farCount = Math.min(350, Math.floor((w * h) / 5500));
      const midCount = Math.min(120, Math.floor((w * h) / 18000));
      const nearCount = Math.min(35, Math.floor((w * h) / 50000));

      stars = [
        ...Array.from({ length: farCount }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          layer: 0 as const,
          size: Math.random() * 0.8 + 0.2,
          opacity: Math.random() * 0.35 + 0.08,
          twinkleSpeed: Math.random() * 0.015 + 0.005,
          phase: Math.random() * Math.PI * 2,
          hue: Math.random(),
        })),
        ...Array.from({ length: midCount }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          layer: 1 as const,
          size: Math.random() * 1.4 + 0.5,
          opacity: Math.random() * 0.5 + 0.2,
          twinkleSpeed: Math.random() * 0.025 + 0.01,
          phase: Math.random() * Math.PI * 2,
          hue: Math.random(),
        })),
        ...Array.from({ length: nearCount }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          layer: 2 as const,
          size: Math.random() * 2.2 + 1,
          opacity: Math.random() * 0.65 + 0.35,
          twinkleSpeed: Math.random() * 0.03 + 0.012,
          phase: Math.random() * Math.PI * 2,
          hue: Math.random(),
        })),
      ];

      const isMobile = w < 768;
      const armCount = isMobile ? 3 : 4;
      const particlesPerArm = Math.min(
        isMobile ? 140 : 280,
        Math.floor((w * h) / (isMobile ? 20000 : 12000))
      );
      spiral = [];
      for (let arm = 0; arm < armCount; arm++) {
        for (let i = 0; i < particlesPerArm; i++) {
          const t = i / particlesPerArm;
          spiral.push({
            arm,
            dist: 40 + t * Math.min(w, h) * 0.48,
            angleOffset: t * 4.2 + (arm / armCount) * Math.PI * 2,
            size: Math.random() * 1.2 + 0.3,
            brightness: (1 - t) * 0.55 + 0.15,
          });
        }
      }

      const brightIndices = stars
        .map((s, i) => ({ i, s }))
        .filter(({ s }) => s.layer >= 1)
        .sort(() => Math.random() - 0.5)
        .slice(0, 18)
        .map(({ i }) => i);

      constellationLinks = [];
      for (let i = 0; i < brightIndices.length; i++) {
        for (let j = i + 1; j < brightIndices.length; j++) {
          const a = brightIndices[i]!;
          const b = brightIndices[j]!;
          const dx = stars[a]!.x - stars[b]!.x;
          const dy = stars[a]!.y - stars[b]!.y;
          if (Math.hypot(dx, dy) < Math.min(w, h) * 0.22) {
            constellationLinks.push({ a, b });
          }
        }
      }
    };

    const hueColor = (hue: number, alpha: number) => {
      if (hue < 0.33) return `rgba(${colors.cyan}, ${alpha})`;
      if (hue < 0.66) return `rgba(${colors.purple}, ${alpha})`;
      if (hue < 0.85) return `rgba(${colors.pink}, ${alpha})`;
      return `rgba(255, 255, 255, ${alpha})`;
    };

    const drawDeepSpace = (w: number, h: number) => {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      if (isLight) {
        grad.addColorStop(0, "rgba(220, 230, 255, 0.4)");
        grad.addColorStop(0.5, "rgba(238, 238, 245, 0.15)");
        grad.addColorStop(1, "rgba(238, 238, 238, 0)");
      } else {
        grad.addColorStop(0, "rgba(8, 12, 28, 0.95)");
        grad.addColorStop(0.45, "rgba(12, 8, 32, 0.6)");
        grad.addColorStop(1, "rgba(3, 5, 12, 0.9)");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    };

    const drawGalacticCore = (cx: number, cy: number, w: number) => {
      const pulse = 0.85 + 0.15 * Math.sin(time * 0.02);
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.22 * pulse);
      core.addColorStop(0, `rgba(255, 255, 255, ${0.14 * intensity})`);
      core.addColorStop(0.15, `rgba(${colors.cyan}, ${0.2 * intensity})`);
      core.addColorStop(0.4, `rgba(${colors.purple}, ${0.12 * intensity})`);
      core.addColorStop(0.7, `rgba(${colors.indigo}, ${0.04 * intensity})`);
      core.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = core;
      ctx.fillRect(0, 0, w, window.innerHeight);

      const ring = ctx.createRadialGradient(cx, cy, w * 0.08, cx, cy, w * 0.35);
      ring.addColorStop(0, "rgba(0, 0, 0, 0)");
      ring.addColorStop(0.5, `rgba(${colors.purple}, ${0.06 * intensity})`);
      ring.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = ring;
      ctx.fillRect(0, 0, w, window.innerHeight);
    };

    const drawNebula = (w: number, h: number, cx: number, cy: number) => {
      const mx = (smoothMouse.x - w / 2) * 0.035;
      const my = (smoothMouse.y - h / 2) * 0.035;

      const blobs = [
        { ox: 0.12, oy: 0.18, r: 0.5, c: colors.purple },
        { ox: 0.78, oy: 0.65, r: 0.42, c: colors.cyan },
        { ox: 0.55, oy: 0.35, r: 0.38, c: colors.pink },
        { ox: 0.3, oy: 0.72, r: 0.35, c: colors.indigo },
      ];

      blobs.forEach((b, i) => {
        const bx =
          w * b.ox +
          mx +
          Math.sin(time * 0.0004 + i) * w * 0.04;
        const by =
          h * b.oy +
          my +
          Math.cos(time * 0.00035 + i * 1.3) * h * 0.03;
        const g = ctx.createRadialGradient(bx, by, 0, bx, by, w * b.r);
        g.addColorStop(0, `rgba(${b.c}, ${0.11 * intensity})`);
        g.addColorStop(0.5, `rgba(${b.c}, ${0.04 * intensity})`);
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      });
    };

    const drawSpiralArms = (cx: number, cy: number) => {
      const rotation = reducedMotion ? 0 : time * 0.00035;

      spiral.forEach((p) => {
        const angle = p.angleOffset + rotation + p.arm * 0.15;
        const x = cx + Math.cos(angle) * p.dist;
        const y = cy + Math.sin(angle) * p.dist * 0.38;
        const flicker = 0.7 + 0.3 * Math.sin(time * 0.05 + p.dist * 0.01);

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colors.purple}, ${p.brightness * flicker * 0.35 * intensity})`;
        ctx.fill();
      });
    };

    const drawStarFlare = (x: number, y: number, size: number, alpha: number, hue: number) => {
      const len = size * 4;
      ctx.strokeStyle = hueColor(hue, alpha * 0.35);
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(x - len, y);
      ctx.lineTo(x + len, y);
      ctx.moveTo(x, y - len);
      ctx.lineTo(x, y + len);
      ctx.stroke();
    };

    const spawnShootingStar = () => {
      const w = window.innerWidth;
      shootingStars.push({
        x: Math.random() * w * 0.8,
        y: -30 - Math.random() * 80,
        vx: 6 + Math.random() * 10,
        vy: 5 + Math.random() * 8,
        life: 0,
        maxLife: 50 + Math.random() * 40,
      });
    };

    const animate = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      time += reducedMotion ? 0 : 1;

      smoothMouse.x += (mouseX - smoothMouse.x) * 0.06;
      smoothMouse.y += (mouseY - smoothMouse.y) * 0.06;

      const cx = w * 0.5 + (smoothMouse.x - w / 2) * 0.012;
      const cy = h * 0.4 + (smoothMouse.y - h / 2) * 0.01;

      ctx.clearRect(0, 0, w, h);
      drawDeepSpace(w, h);
      drawNebula(w, h, cx, cy);
      drawGalacticCore(cx, cy, w);
      drawSpiralArms(cx, cy);

      constellationLinks.forEach(({ a, b }) => {
        const sa = stars[a]!;
        const sb = stars[b]!;
        const pulse = 0.15 + 0.08 * Math.sin(time * 0.03 + a);
        ctx.beginPath();
        ctx.moveTo(sa.x, sa.y);
        ctx.lineTo(sb.x, sb.y);
        ctx.strokeStyle = `rgba(${colors.cyan}, ${pulse * intensity})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      });

      stars.forEach((s, idx) => {
        const speed = s.layer === 0 ? 0.04 : s.layer === 1 ? 0.07 : 0.1;
        if (!reducedMotion) {
          s.y += speed * (1 + s.layer * 0.2);
          if (s.y > h + 8) {
            s.y = -8;
            s.x = Math.random() * w;
          }
        }

        const twinkle =
          s.opacity * (0.5 + 0.5 * Math.sin(time * s.twinkleSpeed + s.phase));
        const alpha = twinkle * intensity * (s.layer === 0 ? 0.7 : s.layer === 1 ? 0.9 : 1);

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = hueColor(s.hue, alpha);
        ctx.fill();

        if (s.layer === 2) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 4, 0, Math.PI * 2);
          ctx.fillStyle = hueColor(s.hue, alpha * 0.1);
          ctx.fill();
          drawStarFlare(s.x, s.y, s.size, alpha, s.hue);
        }
      });

      if (!reducedMotion) {
        nextShootingStar -= 1;
        if (nextShootingStar <= 0) {
          spawnShootingStar();
          if (Math.random() > 0.6) spawnShootingStar();
          nextShootingStar = 90 + Math.random() * 160;
        }

        shootingStars = shootingStars.filter((ss) => {
          ss.x += ss.vx;
          ss.y += ss.vy;
          ss.life += 1;
          const t = ss.life / ss.maxLife;
          const alpha = (1 - t) * intensity;

          const tailLen = 80;
          const grad = ctx.createLinearGradient(
            ss.x,
            ss.y,
            ss.x - ss.vx * 8,
            ss.y - ss.vy * 8
          );
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(0.2, `rgba(${colors.cyan}, ${alpha * 0.8})`);
          grad.addColorStop(0.6, `rgba(${colors.purple}, ${alpha * 0.3})`);
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");

          ctx.beginPath();
          ctx.moveTo(ss.x, ss.y);
          ctx.lineTo(ss.x - ss.vx * (tailLen / 10), ss.y - ss.vy * (tailLen / 10));
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.lineCap = "round";
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(ss.x, ss.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.fill();

          return ss.life < ss.maxLife;
        });
      }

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
  }, [theme, mouseX, mouseY]);

  return (
    <div className="cosmic-root fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div className="cosmic-deep-base absolute inset-0" />
      <div className="cosmic-mesh absolute inset-0" />
      <div className="cosmic-horizon absolute inset-0" />
      <div className="cosmic-light-pillars absolute inset-0" />

      <div className="cosmic-nebula-layer absolute inset-0">
        <div className="cosmic-orb cosmic-orb-1" />
        <div className="cosmic-orb cosmic-orb-2" />
        <div className="cosmic-orb cosmic-orb-3" />
        <div className="cosmic-orb cosmic-orb-4" />
        <div className="cosmic-orb cosmic-orb-5" />
      </div>

      <div className="cosmic-aurora-band absolute inset-0" />
      <div className="cosmic-grid-layer absolute inset-0" />
      <div className="cosmic-grain absolute inset-0" />

      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="cosmic-vignette absolute inset-0" />
      <div className="cosmic-top-glow absolute inset-0" />
    </div>
  );
}
