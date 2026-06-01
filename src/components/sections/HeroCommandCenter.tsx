"use client";

import { motion } from "framer-motion";
import { HeroAmbientGrid, HeroParticles } from "./hero/HeroAmbient";
import { HeroOrbitRing } from "./hero/HeroOrbitRing";
import { HeroSystemPanels } from "./hero/HeroSystemPanels";
import { HeroHologramPortrait } from "./hero/HeroHologramPortrait";
import { HeroStatCards } from "./hero/HeroStatCards";

export function HeroCommandCenter() {
  return (
    <motion.div
      className="relative w-full mx-auto lg:ml-auto"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Command center container */}
      <div className="relative h-[480px] sm:h-[540px] lg:h-[580px] w-full max-w-[520px] mx-auto lg:max-w-none rounded-3xl overflow-visible">
        {/* Depth layers */}
        <div className="absolute inset-0 rounded-3xl border border-white/[0.06] bg-[var(--background-elevated)]/40 backdrop-blur-sm overflow-hidden">
          <HeroAmbientGrid />
          <HeroParticles />

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[var(--nav-neon-cyan)]/30 rounded-tl-3xl" />
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[var(--nav-neon-purple)]/30 rounded-tr-3xl" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[var(--nav-neon-purple)]/20 rounded-bl-3xl" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[var(--nav-neon-cyan)]/20 rounded-br-3xl" />

          {/* HUD header */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            <span className="text-[10px] font-mono text-[var(--nav-neon-cyan)]/80 tracking-widest uppercase">
              Command Center
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-mono text-[var(--muted)]">Live</span>
            </div>
          </div>
        </div>

        {/* Scene layers */}
        <div className="absolute inset-0 flex items-center justify-center pt-6 pb-20">
          <HeroOrbitRing />
          <HeroHologramPortrait />
        </div>

        <HeroSystemPanels />
        <HeroStatCards />

        {/* Deploy ticker */}
        <motion.div
          className="absolute bottom-3 left-4 right-4 z-20 overflow-hidden rounded-lg border border-white/[0.05] bg-black/20 backdrop-blur-sm py-1.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          <div className="hero-ticker flex whitespace-nowrap text-[10px] font-mono text-[var(--muted)]">
            <span className="mx-4">▸ Deployment pipeline running</span>
            <span className="mx-4 text-[var(--nav-neon-cyan)]">▸ 6 microservices healthy</span>
            <span className="mx-4">▸ CloudFront CDN active</span>
            <span className="mx-4 text-emerald-400">▸ Zero downtime achieved</span>
            <span className="mx-4">▸ Deployment pipeline running</span>
            <span className="mx-4 text-[var(--nav-neon-cyan)]">▸ 6 microservices healthy</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
