"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlowBorderProps {
  children: ReactNode;
  className?: string;
  active?: boolean;
}

export function GlowBorder({ children, className, active = false }: GlowBorderProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl p-[1px] overflow-hidden",
        active && "shadow-[0_0_30px_rgba(59,130,246,0.2)]",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple opacity-50" />
      <div className="relative rounded-2xl bg-background/90 backdrop-blur-xl">{children}</div>
    </div>
  );
}
