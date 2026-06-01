"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface NeonButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
  icon?: ReactNode;
  type?: "button" | "submit" | "reset";
}

export function NeonButton({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className,
  icon,
  type = "button",
}: NeonButtonProps) {
  const baseClasses = cn(
    "relative inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200",
    {
      "bg-[var(--accent-cyan)] text-[var(--cta-text)] hover:brightness-110 shadow-[0_0_0_1px_rgba(var(--accent-cyan-rgb),0.2)] hover:shadow-[0_0_24px_rgba(var(--accent-cyan-rgb),0.25)]":
        variant === "primary",
      "border border-[var(--card-border)] surface-subtle text-[var(--foreground-soft)] hover:text-[var(--foreground)] hover:border-[var(--accent-cyan)]/25 hover:surface-muted":
        variant === "secondary",
      "text-[var(--muted)] hover:text-[var(--foreground-soft)]": variant === "ghost",
      "px-4 py-2 text-sm h-9": size === "sm",
      "px-5 py-2.5 text-sm h-10": size === "md",
      "px-7 py-3 text-base h-12": size === "lg",
    },
    className
  );

  const content = (
    <span className="flex items-center gap-2">
      {icon}
      {children}
    </span>
  );

  if (href) {
    return (
      <motion.a href={href} className={baseClasses} whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} className={baseClasses} whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
      {content}
    </motion.button>
  );
}
