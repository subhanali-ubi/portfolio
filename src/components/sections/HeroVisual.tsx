"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useSpring } from "framer-motion";
import { profile } from "@/data/profile";
import {
  HiOutlineCloud,
  HiOutlineChip,
  HiOutlineCode,
  HiOutlineBadgeCheck,
  HiOutlineServer,
} from "react-icons/hi";

const techPills = ["AWS", "React", "Node.js", "MongoDB", "Firebase", "Next.js"];

const expertiseCards = [
  { label: "Cloud Architecture", icon: HiOutlineCloud },
  { label: "MERN Stack", icon: HiOutlineCode },
  { label: "AWS Certified", icon: HiOutlineBadgeCheck },
  { label: "DevOps & APIs", icon: HiOutlineServer },
  { label: "Real-time Systems", icon: HiOutlineChip },
];

const cardPositions = [
  "top-[8%] left-0 lg:-left-4",
  "top-[24%] right-0 lg:-right-4",
  "bottom-[32%] left-0 lg:-left-6",
  "bottom-[16%] right-0 lg:-right-5",
  "bottom-[-6%] left-1/2 -translate-x-1/2",
];

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const rotateX = useSpring(tilt.x, { stiffness: 120, damping: 24 });
  const rotateY = useSpring(tilt.y, { stiffness: 120, damping: 24 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setTilt({
      x: ((e.clientY - r.top - r.height / 2) / r.height) * -2,
      y: ((e.clientX - r.left - r.width / 2) / r.width) * 2,
    });
  };

  const onLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      className="relative w-full max-w-[440px] mx-auto lg:max-w-none lg:ml-auto"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `
              linear-gradient(rgba(var(--accent-cyan-rgb), 0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(var(--accent-cyan-rgb), 0.06) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 80% 80% at 50% 45%, black, transparent)",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[70%]">
          <div className="w-full h-full rounded-full bg-[var(--accent-cyan)]/[0.06] blur-3xl hero-soft-pulse" />
        </div>
      </div>

      <div className="relative pt-4 pb-14 sm:pb-10">
        <div
          ref={ref}
          className="relative mx-auto w-[85%] sm:w-[78%] max-w-[340px]"
          style={{ perspective: "1200px" }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
        >
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            animate={{ y: [0, -5, 0] }}
            transition={{ y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
          >
            <div className="absolute -inset-3 rounded-[2.25rem] border border-[var(--border-subtle)] surface-subtle backdrop-blur-sm" />
            <div className="absolute -inset-1.5 rounded-[2rem] border border-[var(--accent-cyan)]/[0.12] shadow-[0_0_40px_rgba(var(--accent-cyan-rgb),0.06)]" />

            <div className="relative rounded-[1.875rem] overflow-hidden aspect-[4/5] shadow-[0_24px_64px_rgba(0,0,0,0.35)]">
              <Image
                src={profile.avatarUrl}
                alt={profile.name}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 85vw, 340px"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/80 via-transparent to-transparent" />
              <div className="absolute inset-0 ring-1 ring-inset ring-[var(--border-subtle)] rounded-[1.875rem]" />
            </div>
          </motion.div>

          {expertiseCards.map((card, i) => {
            const Icon = card.icon;
            const hiddenOnMobile = i === 4 ? "" : "hidden sm:flex";
            return (
              <motion.div
                key={card.label}
                className={`absolute z-10 ${cardPositions[i]} ${hiddenOnMobile}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: [0, -3, 0] }}
                transition={{
                  opacity: { delay: 0.5 + i * 0.08, duration: 0.5 },
                  y: { delay: 0.8 + i * 0.2, duration: 5 + i * 0.5, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--background)]/80 backdrop-blur-md shadow-[var(--shadow-soft)]">
                  <Icon className="w-3.5 h-3.5 text-[var(--accent-cyan)] shrink-0" />
                  <span className="text-[11px] font-medium text-[var(--foreground-soft)] whitespace-nowrap">
                    {card.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 mt-8 px-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {techPills.map((tech, i) => (
            <motion.span
              key={tech}
              className="px-3 py-1.5 rounded-full text-[11px] font-mono font-medium text-[var(--muted)] border border-[var(--border-subtle)] surface-subtle backdrop-blur-sm"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 + i * 0.05 }}
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
