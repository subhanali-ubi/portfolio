"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { HiOutlineLocationMarker } from "react-icons/hi";
import {
  SiReact, SiNextdotjs, SiTypescript, SiNodedotjs,
  SiDocker, SiKubernetes, SiGraphql, SiTailwindcss,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { IconType } from "react-icons";

interface FloatIcon {
  id: string;
  icon: IconType;
  color: string;
  style: React.CSSProperties;
  delay: number;
  duration: number;
}

const floatIcons: FloatIcon[] = [
  { id: "react", icon: SiReact, color: "#61DAFB", style: { top: "6%", left: "-4%" }, delay: 0, duration: 4.2 },
  { id: "aws", icon: FaAws, color: "#FF9900", style: { top: "18%", right: "-5%" }, delay: 0.5, duration: 5 },
  { id: "next", icon: SiNextdotjs, color: "#ffffff", style: { top: "42%", left: "-6%" }, delay: 1, duration: 4.5 },
  { id: "ts", icon: SiTypescript, color: "#3178C6", style: { top: "55%", right: "-4%" }, delay: 0.3, duration: 5.5 },
  { id: "docker", icon: SiDocker, color: "#2496ED", style: { bottom: "28%", left: "-3%" }, delay: 0.8, duration: 4.8 },
  { id: "k8s", icon: SiKubernetes, color: "#326CE5", style: { bottom: "14%", right: "-5%" }, delay: 1.2, duration: 5.2 },
  { id: "graphql", icon: SiGraphql, color: "#E10098", style: { top: "30%", left: "2%" }, delay: 0.6, duration: 6 },
  { id: "tailwind", icon: SiTailwindcss, color: "#06B6D4", style: { bottom: "38%", right: "0%" }, delay: 1.5, duration: 4.6 },
];

function FloatingIconOrb({ icon: Icon, color, style, delay, duration }: FloatIcon) {
  return (
    <motion.div
      className="absolute z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center border border-white/10 bg-[var(--background)]/80 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
      style={style}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -10, 0, 8, 0],
      }}
      transition={{
        opacity: { delay: 0.6 + delay, duration: 0.4 },
        scale: { delay: 0.6 + delay, duration: 0.4 },
        y: { delay: 0.6 + delay, duration, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      <Icon className="w-5 h-5 sm:w-[22px] sm:h-[22px]" style={{ color }} />
    </motion.div>
  );
}

export function HeroProfile() {
  return (
    <div className="relative w-full max-w-[420px] mx-auto lg:max-w-none lg:ml-auto px-2 sm:px-0">
      {/* Soft glow behind — not a box */}
      <div className="absolute inset-4 rounded-[2rem] bg-gradient-to-br from-[var(--accent)]/20 to-[var(--accent-secondary)]/10 blur-3xl pointer-events-none" />

      <motion.div
        className="relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.35 }}
      >
        {/* Floating icon orbs */}
        {floatIcons.map((item) => (
          <FloatingIconOrb key={item.id} {...item} />
        ))}

        {/* Unified image — full bleed, no inner box */}
        <div className="relative rounded-[1.75rem] sm:rounded-[2rem] overflow-hidden aspect-[3/4] max-h-[520px] shadow-[0_20px_60px_rgba(0,0,0,0.4)] ring-1 ring-white/[0.08]">
          <Image
            src={profile.avatarUrl}
            alt={profile.name}
            fill
            className="object-cover object-[center_15%] scale-105"
            sizes="(max-width: 768px) 90vw, 420px"
            priority
          />

          {/* Seamless bottom fade — stats live inside the image */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/40 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
            <p className="flex items-center gap-1.5 text-xs text-[var(--muted)] mb-4">
              <HiOutlineLocationMarker className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
              {profile.location}
            </p>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { value: "8+", label: "Years" },
                { value: "50+", label: "Projects" },
                { value: "99.9%", label: "Uptime" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="text-center py-2.5 sm:py-3 rounded-xl bg-white/[0.06] backdrop-blur-sm border border-white/[0.08]"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.08 }}
                >
                  <p className="text-base sm:text-lg font-semibold text-[var(--foreground)]">{stat.value}</p>
                  <p className="text-[10px] sm:text-xs text-[var(--muted)]">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Accent line — ties image to layout, not a separate frame */}
        <div className="absolute -bottom-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/50 to-transparent" />
      </motion.div>
    </div>
  );
}
