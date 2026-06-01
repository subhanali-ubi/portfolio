"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { experience } from "@/data/experience";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          label="Experience"
          title="Professional Journey"
          description="Professional experience from LinkedIn — roles across cloud, full-stack, and software engineering."
        />

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan via-accent-blue to-accent-purple md:-translate-x-px" />

          {experience.map((exp, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={exp.id}
                className={`relative flex items-start gap-8 mb-12 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className={`hidden md:block flex-1 ${isLeft ? "text-right" : "text-left"}`}>
                  <span className="text-sm font-mono text-accent-cyan">{exp.period}</span>
                  <p className="text-xs text-muted mt-1">{exp.location}</p>
                </div>

                <div className="relative z-10 shrink-0">
                  <motion.div
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-purple)] flex items-center justify-center shadow-[0_0_20px_rgba(var(--accent-cyan-rgb),0.25)]"
                    whileHover={{ scale: 1.2 }}
                  >
                    <span className="text-white font-bold text-sm">{String(i + 1).padStart(2, "0")}</span>
                  </motion.div>
                </div>

                <div className="flex-1">
                  <GlassCard glow className="!p-6">
                    <div className="md:hidden mb-2">
                      <span className="text-sm font-mono text-accent-cyan">{exp.period}</span>
                      <p className="text-xs text-muted">{exp.location}</p>
                    </div>
                    <h3 className="text-lg font-bold mb-1">{exp.role}</h3>
                    <p className="text-accent-cyan text-sm mb-3">{exp.company}</p>
                    <p className="text-sm text-muted mb-4 leading-relaxed">{exp.description}</p>
                    {exp.achievements.length > 0 && (
                      <ul className="space-y-2 mb-4">
                        {exp.achievements.map((a) => (
                          <li key={a} className="flex items-start gap-2 text-sm">
                            <span className="text-accent-cyan mt-0.5 shrink-0">▸</span>
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span key={t} className="px-2 py-1 rounded-md text-xs font-mono bg-accent-blue/10 text-accent-cyan">
                          {t}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
