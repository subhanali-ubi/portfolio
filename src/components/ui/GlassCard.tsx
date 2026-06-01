"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import { forwardRef } from "react";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  glow?: boolean;
  hover?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, glow = false, hover = true, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          "glass-card rounded-2xl p-6 relative overflow-hidden",
          glow && "shadow-[0_8px_32px_rgba(0,0,0,0.2),0_0_40px_rgba(var(--accent-cyan-rgb),0.06)]",
          hover &&
            "transition-all duration-300 hover:border-[var(--accent)]/25 hover:shadow-[0_12px_40px_rgba(0,0,0,0.25),0_0_48px_rgba(var(--accent-purple-rgb),0.08)]",
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

GlassCard.displayName = "GlassCard";
