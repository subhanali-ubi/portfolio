"use client";

import { motion } from "framer-motion";
import { IconType } from "react-icons";
import { SiReact, SiDocker, SiKubernetes, SiFirebase } from "react-icons/si";
import { FaAws } from "react-icons/fa";

interface OrbitItem {
  id: string;
  icon: IconType;
  color: string;
  label: string;
}

const orbitItems: OrbitItem[] = [
  { id: "react", icon: SiReact, color: "#61DAFB", label: "React" },
  { id: "aws", icon: FaAws, color: "#FF9900", label: "AWS" },
  { id: "docker", icon: SiDocker, color: "#2496ED", label: "Docker" },
  { id: "k8s", icon: SiKubernetes, color: "#326CE5", label: "K8s" },
  { id: "firebase", icon: SiFirebase, color: "#FFCA28", label: "Firebase" },
];

const ORBIT_RADIUS = 168;
const DURATION = 36;

export function HeroOrbitRing() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {/* Static guide rings */}
      <div className="absolute w-[340px] h-[340px] rounded-full border border-[var(--nav-neon-cyan)]/10" />
      <div className="absolute w-[300px] h-[300px] rounded-full border border-dashed border-[var(--nav-neon-purple)]/15 hero-ring-spin-slow" />

      {/* Rotating orbit */}
      <motion.div
        className="absolute w-[340px] h-[340px]"
        animate={{ rotate: 360 }}
        transition={{ duration: DURATION, repeat: Infinity, ease: "linear" }}
      >
        {orbitItems.map((item, i) => {
          const angle = (360 / orbitItems.length) * i;
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `rotate(${angle}deg) translateY(-${ORBIT_RADIUS}px)`,
              }}
            >
              <motion.div
                className="group -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                animate={{ rotate: -360 }}
                transition={{ duration: DURATION, repeat: Infinity, ease: "linear" }}
              >
                <div className="relative flex flex-col items-center gap-1">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center border border-white/10 bg-[var(--background)]/80 backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all duration-300 group-hover:scale-110 group-hover:border-[var(--nav-neon-cyan)]/40 group-hover:shadow-[0_0_28px_rgba(6,182,212,0.3)]">
                    <Icon className="w-5 h-5" style={{ color: item.color }} />
                  </div>
                  <span className="text-[9px] font-mono text-[var(--muted)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
