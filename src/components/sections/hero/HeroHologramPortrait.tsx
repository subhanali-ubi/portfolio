"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useSpring } from "framer-motion";
import { profile } from "@/data/profile";

export function HeroHologramPortrait() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const springConfig = { stiffness: 180, damping: 22 };
  const rotateX = useSpring(tilt.x, springConfig);
  const rotateY = useSpring(tilt.y, springConfig);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    const y = -(e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    setTilt({ x: x * 8, y: y * 8 });
  };

  const handleLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      ref={containerRef}
      className="relative z-20 flex items-center justify-center"
      style={{ perspective: "1000px" }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {/* Floating shadow */}
      <motion.div
        className="absolute bottom-[-12%] w-[55%] h-8 rounded-[100%] bg-[var(--nav-neon-cyan)]/10 blur-2xl"
        animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Outer holographic rings */}
      <motion.div
        className="absolute w-[240px] h-[240px] sm:w-[260px] sm:h-[260px] rounded-full border border-[var(--nav-neon-cyan)]/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute w-[280px] h-[280px] sm:w-[300px] sm:h-[300px] rounded-full border border-dashed border-[var(--nav-neon-purple)]/25"
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      />

      {/* Core energy glow */}
      <div className="absolute w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-[var(--nav-neon-cyan)]/25 via-[var(--nav-neon-purple)]/15 to-transparent blur-2xl hero-core-pulse" />

      {/* 3D floating portrait */}
      <motion.div
        className="relative preserve-3d"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={{ y: [0, -10, 0] }}
        transition={{ y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
      >
        {/* Animated gradient border */}
        <div className="hero-holo-border relative p-[2px] rounded-full">
          <div className="relative w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] rounded-full overflow-hidden">
            <Image
              src={profile.avatarUrl}
              alt={profile.name}
              fill
              className="object-cover object-top scale-110 hero-holo-image"
              sizes="200px"
              priority
            />

            {/* Hologram overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--nav-neon-cyan)]/20 via-transparent to-[var(--nav-neon-purple)]/10 mix-blend-overlay" />
            <div className="absolute inset-0 hero-scanlines pointer-events-none" />
            <div className="absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(6,182,212,0.25)]" />
            <div className="absolute inset-0 rounded-full ring-2 ring-[var(--nav-neon-cyan)]/30 ring-offset-2 ring-offset-transparent" />
          </div>
        </div>

        {/* AI core label */}
        <motion.div
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full glass border border-[var(--nav-neon-cyan)]/25 text-[9px] font-mono uppercase tracking-[0.2em] text-[var(--nav-neon-cyan)] whitespace-nowrap"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          Neural Core Active
        </motion.div>
      </motion.div>
    </div>
  );
}
