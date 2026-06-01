"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

function generateContributions(seed = 42) {
  const weeks = 52;
  const days = 7;
  const data: number[][] = [];
  let s = seed;

  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  for (let w = 0; w < weeks; w++) {
    const week: number[] = [];
    for (let d = 0; d < days; d++) {
      const r = rand();
      if (r > 0.7) week.push(Math.floor(rand() * 4) + 1);
      else if (r > 0.4) week.push(Math.floor(rand() * 2) + 1);
      else week.push(0);
    }
    data.push(week);
  }
  return data;
}
const levelColors = [
  "bg-white/5",
  "bg-accent-cyan/20",
  "bg-accent-cyan/40",
  "bg-accent-blue/60",
  "bg-accent-purple/80",
];

export function GitHubActivity() {
  const contributions = useMemo(() => generateContributions(), []);
  const totalContributions = contributions.flat().reduce((a, b) => a + b, 0);

  return (
    <section id="github" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Open Source"
          title="GitHub Activity"
          description="Consistent contribution patterns across projects and open source."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <GlassCard glow className="overflow-x-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-2xl font-bold">{totalContributions.toLocaleString()}</span>
                <span className="text-muted text-sm ml-2">contributions in the last year</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <span>Less</span>
                {levelColors.map((color, i) => (
                  <div key={i} className={`w-3 h-3 rounded-sm ${color}`} />
                ))}
                <span>More</span>
              </div>
            </div>

            <div className="flex gap-[3px] min-w-max">
              {contributions.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {week.map((level, di) => (
                    <motion.div
                      key={`${wi}-${di}`}
                      className={`w-3 h-3 rounded-sm ${levelColors[level] || levelColors[0]} hover:ring-1 hover:ring-accent-cyan/50 transition-all`}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: wi * 0.005 }}
                      title={`${level} contributions`}
                    />
                  ))}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/5">
              {[
                { label: "Repositories", value: "42" },
                { label: "Stars Earned", value: "1.2K" },
                { label: "Pull Requests", value: "380+" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-xl font-bold text-accent-cyan">{stat.value}</div>
                  <div className="text-xs text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
