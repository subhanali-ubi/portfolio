"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { HiOutlineSun, HiOutlineMoon, HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { profile } from "@/data/profile";
import { NavbarParticles } from "./nav/NavbarParticles";
import { NavLinkItem } from "./nav/NavLinkItem";
import { MagneticWrap } from "./nav/MagneticWrap";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { toggleTheme, isDark } = useTheme();
  const scrollProgress = useScrollProgress();
  const [mouseGlowX, setMouseGlowX] = useState("50%");

  const handleNavMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setMouseGlowX(`${x}%`);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((l) => document.querySelector(l.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveSection(`#${visible[0].target.id}`);
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: [0, 0.2, 0.5] }
    );
    sections.forEach((s) => observer.observe(s!));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 pt-3 sm:pt-4"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        onMouseMove={handleNavMouseMove}
      >
        {/* Scroll progress line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--surface-subtle)] overflow-hidden rounded-full mx-3 sm:mx-4">
          <motion.div
            className="h-full bg-gradient-to-r from-[var(--accent-cyan)] via-[var(--accent-purple)] to-[var(--accent-cyan)] shadow-[0_0_12px_var(--accent-cyan)]"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>

        <motion.nav
          aria-label="Main navigation"
          className={cn(
            "nav-glass relative mx-auto max-w-7xl overflow-hidden rounded-2xl border transition-[box-shadow,border-color,background] duration-500",
            scrolled
              ? "nav-glass-scrolled border-[var(--nav-border-glow)] shadow-[var(--shadow-nav)]"
              : "border-[var(--border-subtle)] shadow-[var(--shadow-nav-rest)]"
          )}
          animate={{ height: scrolled ? 60 : 68 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <NavbarParticles />

          {/* Mouse-reactive glow */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(320px circle at ${mouseGlowX} 50%, rgba(var(--accent-cyan-rgb), 0.1), transparent 65%)`,
            }}
            aria-hidden="true"
          />

          {/* Inner row — single horizontal line */}
          <div className="relative z-10 flex h-full flex-row items-center justify-between gap-4 px-3 sm:px-5">
            {/* LEFT — avatar + name + title (grouped, single row) */}
            <a
              href="#hero"
              className="group flex min-w-0 shrink-0 flex-row items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]/40 rounded-xl"
            >
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-[var(--accent-cyan)]/30 transition-all duration-300 group-hover:ring-[var(--accent-cyan)]/60 group-hover:shadow-[0_0_20px_rgba(var(--accent-cyan-rgb),0.25)] sm:h-11 sm:w-11">
                <Image
                  src={profile.avatarUrl}
                  alt={profile.name}
                  fill
                  className="object-cover object-top"
                  sizes="44px"
                  priority
                />
              </div>
              <div className="hidden min-w-0 flex-col justify-center sm:flex">
                <span className="truncate text-[14px] font-semibold leading-tight text-[var(--foreground)] transition-colors group-hover:text-[var(--accent-cyan)]">
                  {profile.name}
                </span>
                <span className="truncate text-[10px] leading-snug text-[var(--muted)] max-w-[180px] md:max-w-[240px] lg:max-w-none">
                  {profile.designation}
                </span>
              </div>
            </a>

            {/* RIGHT — links + theme + CTA (single horizontal row) */}
            <div className="flex shrink-0 flex-row items-center gap-1 md:gap-2">
              <div className="hidden lg:flex flex-row items-center gap-0.5">
                {navLinks.map((link) => (
                  <NavLinkItem
                    key={link.href}
                    href={link.href}
                    label={link.label}
                    isActive={activeSection === link.href}
                  />
                ))}
              </div>

              <div className="hidden lg:block h-5 w-px bg-gradient-to-b from-transparent via-[var(--divider)] to-transparent mx-1" />

              <MagneticWrap strength={0.18}>
                <button
                  onClick={toggleTheme}
                  className="nav-icon-btn flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] surface-subtle text-[var(--muted)] transition-all duration-300 hover:border-[var(--accent-purple)]/30 hover:text-[var(--accent-purple)] hover:shadow-[0_0_16px_rgba(var(--accent-purple-rgb),0.15)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-purple)]/40"
                  aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                >
                  {isDark ? (
                    <HiOutlineSun className="h-[18px] w-[18px]" />
                  ) : (
                    <HiOutlineMoon className="h-[18px] w-[18px]" />
                  )}
                </button>
              </MagneticWrap>

              <MagneticWrap strength={0.22} className="hidden md:inline-flex">
                <motion.a
                  href="#contact"
                  className="nav-cta relative inline-flex h-9 items-center overflow-hidden rounded-xl px-4 text-[13px] font-semibold text-[var(--cta-text)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]/50"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-purple)]" />
                  <span className="absolute inset-0 nav-cta-pulse opacity-70" aria-hidden="true" />
                  <span className="relative z-10 whitespace-nowrap">Let&apos;s Talk</span>
                </motion.a>
              </MagneticWrap>

              <MagneticWrap strength={0.18} className="lg:hidden">
                <button
                  onClick={() => setMobileOpen(true)}
                  className="nav-icon-btn flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] surface-subtle text-[var(--muted)] hover:text-[var(--accent-cyan)] hover:border-[var(--accent-cyan)]/30 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]/40"
                  aria-label="Open navigation menu"
                  aria-expanded={mobileOpen}
                >
                  <HiOutlineMenuAlt3 className="h-5 w-5" />
                </button>
              </MagneticWrap>
            </div>
          </div>
        </motion.nav>
      </motion.header>

      {/* Fullscreen mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className="absolute inset-0 bg-[var(--overlay)] backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />

            <motion.div
              className="relative flex h-full flex-col"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="dot-bg absolute inset-0 opacity-30 pointer-events-none" />

              <div className="relative flex items-center justify-between p-5 border-b border-[var(--border-subtle)]">
                <div className="flex flex-row items-center gap-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-[var(--accent-cyan)]/40">
                    <Image src={profile.avatarUrl} alt={profile.name} fill className="object-cover object-top" sizes="44px" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-[var(--foreground)]">{profile.name}</span>
                    <span className="text-[11px] text-[var(--muted)]">{profile.designation}</span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] surface-muted text-[var(--foreground)]"
                  aria-label="Close menu"
                >
                  <HiX className="h-5 w-5" />
                </button>
              </div>

              <nav className="relative flex flex-1 flex-col justify-center gap-2 px-6 py-8">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl px-5 py-4 text-lg font-medium transition-colors",
                      activeSection === link.href
                        ? "bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan)] border border-[var(--accent-cyan)]/20"
                        : "text-[var(--muted)] hover:surface-subtle hover:text-[var(--foreground)]"
                    )}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {activeSection === link.href && (
                      <span className="h-2 w-2 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_8px_var(--accent-cyan)]" />
                    )}
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <div className="relative flex flex-col gap-3 border-t border-[var(--border-subtle)] p-6">
                <button
                  onClick={toggleTheme}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] surface-muted text-sm font-medium text-[var(--foreground-soft)]"
                >
                  {isDark ? <HiOutlineSun className="h-5 w-5" /> : <HiOutlineMoon className="h-5 w-5" />}
                  {isDark ? "Light mode" : "Dark mode"}
                </button>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="nav-cta flex h-12 items-center justify-center rounded-xl bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-purple)] text-sm font-semibold text-[var(--cta-text)]"
                >
                  Let&apos;s Talk
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
