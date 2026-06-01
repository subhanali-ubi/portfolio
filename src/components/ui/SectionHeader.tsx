"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
  align?: "center" | "left";
}

export function SectionHeader({ label, title, description, className, align = "center" }: SectionHeaderProps) {
  return (
    <motion.div
      className={cn("mb-14 md:mb-16", align === "center" ? "text-center" : "text-left", className)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
    >
      <span className="inline-block text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
        {label}
      </span>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3 text-balance">{title}</h2>
      {description && (
        <p className={cn("text-[var(--muted)] text-base leading-relaxed max-w-2xl", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
