"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface NavLinkItemProps {
  href: string;
  label: string;
  isActive: boolean;
  onClick?: () => void;
}

export function NavLinkItem({ href, label, isActive, onClick }: NavLinkItemProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="group relative flex items-center gap-2 px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]/50 rounded-lg"
      aria-current={isActive ? "page" : undefined}
    >
      {isActive && (
        <motion.span
          layoutId="nav-active-bg"
          className="absolute inset-0 z-0 rounded-lg bg-[var(--accent-cyan)]/[0.06] border border-[var(--accent-cyan)]/20 shadow-[0_0_20px_rgba(var(--accent-cyan-rgb),0.08)]"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}

      {isActive && (
        <motion.span
          layoutId="nav-active-dot"
          className="relative z-10 flex h-1.5 w-1.5 shrink-0"
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        >
          <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-cyan)] opacity-50 animate-ping" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_8px_var(--accent-cyan)]" />
        </motion.span>
      )}

      <motion.span
        className={cn(
          "relative z-10 text-[13px] font-medium tracking-wide whitespace-nowrap transition-colors duration-200",
          isActive
            ? "text-[var(--accent-cyan)] nav-link-active"
            : "text-[var(--muted)] group-hover:text-[var(--foreground)]"
        )}
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        {label}
        <span
          className={cn(
            "absolute -bottom-0.5 left-0 h-px bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-purple)] transition-all duration-300",
            isActive ? "w-full opacity-100" : "w-0 opacity-0 group-hover:w-full group-hover:opacity-80"
          )}
        />
      </motion.span>
    </a>
  );
}
