"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const pipelineStages = [
  { name: "Code Push", icon: "📝", status: "complete" },
  { name: "Build", icon: "🔨", status: "complete" },
  { name: "Test", icon: "🧪", status: "complete" },
  { name: "Security Scan", icon: "🔒", status: "complete" },
  { name: "Deploy Staging", icon: "🚀", status: "active" },
  { name: "Deploy Production", icon: "☁️", status: "pending" },
];

export function DeploymentPipeline() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="DevOps"
          title="Deployment Pipeline"
          description="Automated CI/CD pipeline ensuring reliable, zero-downtime deployments."
        />

        <motion.div
          className="glass-card rounded-2xl p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between overflow-x-auto gap-2 pb-4">
            {pipelineStages.map((stage, i) => (
              <div key={stage.name} className="flex items-center shrink-0">
                <motion.div
                  className="flex flex-col items-center gap-2"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl border transition-all ${
                      stage.status === "complete"
                        ? "bg-green-500/10 border-green-500/30 shadow-[0_0_15px_rgba(34,197,94,0.2)]"
                        : stage.status === "active"
                        ? "bg-accent-blue/10 border-accent-cyan/30 shadow-[0_0_20px_rgba(6,182,212,0.3)] animate-pulse-glow"
                        : "bg-white/5 border-white/10"
                    }`}
                  >
                    {stage.icon}
                  </div>
                  <span className={`text-xs font-mono whitespace-nowrap ${
                    stage.status === "active" ? "text-accent-cyan" :
                    stage.status === "complete" ? "text-green-400" : "text-muted"
                  }`}>
                    {stage.name}
                  </span>
                  {stage.status === "complete" && (
                    <span className="text-[10px] text-green-400">✓ Passed</span>
                  )}
                  {stage.status === "active" && (
                    <span className="text-[10px] text-accent-cyan">Running...</span>
                  )}
                </motion.div>

                {i < pipelineStages.length - 1 && (
                  <motion.div
                    className="w-8 md:w-16 h-px mx-2 bg-gradient-to-r from-green-500/50 to-accent-cyan/50"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 + 0.2 }}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-muted">
            <span>Branch: main</span>
            <span>Commit: a3f8c2d</span>
            <span>Build #847</span>
            <span className="text-green-400">All checks passing</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
