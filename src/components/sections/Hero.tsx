"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { NeonButton } from "@/components/ui/NeonButton";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { MagneticWrap } from "@/components/layout/nav/MagneticWrap";
import { profile } from "@/data/profile";
import { FaLinkedin } from "react-icons/fa";
import { HiOutlineArrowDown, HiOutlineDownload, HiOutlineMail } from "react-icons/hi";

const roleCycle = [
  "MERN stack applications",
  "AWS cloud architecture",
  "Scalable SaaS platforms",
  "Real-time dashboard systems",
];

const socialIconMap: Record<string, typeof FaLinkedin> = {
  linkedin: FaLinkedin,
};

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roleCycle[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < current.length) {
            setDisplayText(current.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2400);
          }
        } else if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roleCycle.length);
        }
      },
      isDeleting ? 30 : 55
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden hero-surface">
      <div className="absolute inset-0 dot-bg opacity-30 pointer-events-none" />
      <div className="gradient-orb w-[480px] h-[480px] bg-[var(--accent)]/8 -top-40 -left-32 animate-float" />
      <div className="gradient-orb w-[360px] h-[360px] bg-[var(--accent-secondary)]/6 bottom-0 right-0 hero-soft-pulse" />
      <div className="gradient-orb w-[280px] h-[280px] bg-[var(--accent-pink)]/5 top-1/3 right-1/4 hero-soft-pulse" style={{ animationDelay: "1.5s" }} />

      <div
        className="hidden lg:block absolute top-1/2 left-[55%] -translate-x-1/2 -translate-y-1/2 w-[320px] h-[360px] pointer-events-none z-[1]"
        aria-hidden="true"
        style={{
          background: "radial-gradient(ellipse at center, rgba(var(--accent-cyan-rgb), 0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 pt-24 pb-24 md:pt-28 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">
          <div className="order-2 lg:order-1 text-center lg:text-left max-w-xl mx-auto lg:mx-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--card-border)] surface-subtle mb-8"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-[var(--foreground-soft)]">
                {profile.availability}
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-[1.15] tracking-tight text-[var(--foreground)] mb-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {profile.name}
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl font-medium text-[var(--foreground-soft)] leading-snug mb-5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Senior Software Engineer &{" "}
              <span className="gradient-text">Cloud Architect</span>
            </motion.p>

            <motion.p
              className="text-base sm:text-lg text-[var(--muted)] leading-relaxed mb-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38 }}
            >
              {profile.subheading}
            </motion.p>

            <motion.p
              className="text-sm sm:text-base text-[var(--muted)] leading-relaxed mb-6"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              {profile.intro}
            </motion.p>

            <motion.div
              className="text-sm text-[var(--muted)] mb-8 h-6 font-mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.52 }}
            >
              <span className="text-[var(--accent-cyan)]">{displayText}</span>
              <span className="typing-cursor" />
            </motion.div>

            <motion.div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-10"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.58 }}
            >
              <MagneticWrap strength={0.15}>
                <NeonButton href="#projects" variant="primary">
                  View Projects
                </NeonButton>
              </MagneticWrap>
              <MagneticWrap strength={0.15}>
                <NeonButton href="#contact" variant="secondary" icon={<HiOutlineMail className="w-4 h-4" />}>
                  Contact Me
                </NeonButton>
              </MagneticWrap>
              <MagneticWrap strength={0.12}>
                <NeonButton href={profile.resumeUrl} variant="ghost" size="sm" icon={<HiOutlineDownload className="w-4 h-4" />}>
                  Download Resume
                </NeonButton>
              </MagneticWrap>
            </motion.div>

            <motion.div
              className="flex items-center justify-center lg:justify-start gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
            >
              {profile.socials.map(({ name, url, icon }) => {
                const Icon = socialIconMap[icon] || FaLinkedin;
                return (
                  <motion.a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl border border-[var(--card-border)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--accent-cyan)] hover:border-[var(--accent-cyan)]/25 surface-subtle transition-all duration-300"
                    whileHover={{ y: -2 }}
                    aria-label={name}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </motion.div>
          </div>

          <div className="order-1 lg:order-2">
            <HeroVisual />
          </div>
        </div>

        <motion.a
          href="#about"
          className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-[var(--muted)] hover:text-[var(--foreground-soft)] transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          aria-label="Scroll to about"
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.2em]">Scroll</span>
          <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
            <HiOutlineArrowDown className="w-4 h-4" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
