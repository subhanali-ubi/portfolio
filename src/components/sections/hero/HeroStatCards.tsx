"use client";

import { motion } from "framer-motion";
import { HiOutlineClock, HiOutlineCube, HiOutlineTrendingUp } from "react-icons/hi";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const stats = [
  { icon: HiOutlineClock, value: 8, suffix: "+", label: "Years Experience", decimals: 0 },
  { icon: HiOutlineCube, value: 50, suffix: "+", label: "Systems Built", decimals: 0 },
  { icon: HiOutlineTrendingUp, value: 99.9, suffix: "%", label: "Cloud Uptime", decimals: 1 },
];

export function HeroStatCards() {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-30 flex justify-center gap-2 sm:gap-3 px-2 translate-y-[40%] sm:translate-y-[35%]">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            className="hero-stat-card group flex-1 max-w-[140px] rounded-xl border border-white/[0.08] bg-[var(--background)]/75 backdrop-blur-xl px-3 py-3 sm:px-4 sm:py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-300 hover:border-[var(--nav-neon-cyan)]/30 hover:shadow-[0_0_24px_rgba(6,182,212,0.15)]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: [0, -4, 0] }}
            transition={{
              opacity: { delay: 1 + i * 0.1, duration: 0.5 },
              y: { delay: 1.2 + i * 0.15, duration: 3.5 + i * 0.5, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <Icon className="w-4 h-4 text-[var(--nav-neon-cyan)] mb-2 opacity-80 group-hover:opacity-100 transition-opacity" />
            <p className="text-lg sm:text-xl font-bold gradient-text leading-none">
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals}
              />
            </p>
            <p className="text-[9px] sm:text-[10px] text-[var(--muted)] mt-1.5 leading-tight">{stat.label}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
