"use client";

import { motion } from "framer-motion";
import { HiOutlineCheckCircle, HiOutlineCloud, HiOutlineChip, HiOutlineServer } from "react-icons/hi";

const panels = [
  {
    id: "status",
    icon: HiOutlineCheckCircle,
    label: "System Status",
    value: "ONLINE",
    color: "text-emerald-400",
    position: "top-[8%] left-[2%] sm:left-[0%]",
    delay: 0.5,
  },
  {
    id: "aws",
    icon: HiOutlineCloud,
    label: "AWS Infrastructure",
    value: "Active",
    color: "text-[var(--nav-neon-cyan)]",
    position: "top-[12%] right-[0%] sm:right-[2%]",
    delay: 0.65,
  },
  {
    id: "ai",
    icon: HiOutlineChip,
    label: "AI Processing",
    value: "98%",
    color: "text-[var(--nav-neon-purple)]",
    position: "bottom-[38%] left-[-2%] sm:left-[0%]",
    delay: 0.8,
  },
  {
    id: "api",
    icon: HiOutlineServer,
    label: "API Health",
    value: "99.9%",
    color: "text-emerald-400",
    position: "bottom-[42%] right-[-2%] sm:right-[0%]",
    delay: 0.95,
  },
];

export function HeroSystemPanels() {
  return (
    <>
      {panels.map((panel, i) => {
        const Icon = panel.icon;
        const floatDuration = 4 + i * 0.8;
        return (
          <motion.div
            key={panel.id}
            className={`absolute z-30 ${panel.position} hidden sm:block`}
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
            transition={{
              opacity: { delay: panel.delay, duration: 0.5 },
              scale: { delay: panel.delay, duration: 0.5 },
              y: { delay: panel.delay + 0.5, duration: floatDuration, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <div className="hero-panel glass min-w-[130px] rounded-xl px-3.5 py-2.5 border border-white/[0.08] backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.25)]">
              <div className="flex items-center gap-2 mb-1">
                <Icon className={`w-3.5 h-3.5 ${panel.color}`} />
                <span className="text-[9px] font-mono uppercase tracking-wider text-[var(--muted)]">
                  {panel.label}
                </span>
              </div>
              <p className={`text-sm font-semibold font-mono ${panel.color}`}>{panel.value}</p>
              {panel.id === "ai" && (
                <div className="mt-1.5 h-1 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[var(--nav-neon-purple)] to-[var(--nav-neon-cyan)]"
                    initial={{ width: 0 }}
                    animate={{ width: "98%" }}
                    transition={{ delay: 1.2, duration: 1.2 }}
                  />
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </>
  );
}
