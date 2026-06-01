"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { profile } from "@/data/profile";
import { experience, totalExperience } from "@/data/experience";
import { HiOutlineLightBulb, HiOutlineCode, HiOutlineCloud } from "react-icons/hi";

const mindsetIcons = [HiOutlineLightBulb, HiOutlineCode, HiOutlineCloud];
const mindsetLabels = ["Systems Thinking", "Clean Architecture", "Cloud Native"];

export function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="About Me"
          title="Building Modern Systems"
          description={profile.professionalIdentity}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard glow className="h-full">
              <h3 className="text-2xl font-bold mb-4 gradient-text">Who I Am</h3>
              <p className="text-muted leading-relaxed mb-6">{profile.about.intro}</p>
              <p className="text-muted leading-relaxed">{profile.about.mindset}</p>
              <p className="text-sm text-[var(--accent-cyan)] mt-6 font-mono">
                {totalExperience} of professional experience
              </p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {profile.about.highlights.map((highlight, i) => (
              <GlassCard key={i} className="!p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-accent-cyan text-sm font-bold">{i + 1}</span>
                  </div>
                  <p className="text-sm leading-relaxed">{highlight}</p>
                </div>
              </GlassCard>
            ))}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {mindsetLabels.map((label, i) => {
            const Icon = mindsetIcons[i];
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <GlassCard className="text-center group">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-accent-cyan" />
                  </div>
                  <h4 className="font-semibold text-lg">{label}</h4>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Career Timeline</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {experience.map((exp, i) => (
              <GlassCard key={exp.id} className="relative">
                <div className="text-xs font-mono text-accent-cyan mb-2">{exp.period}</div>
                <h4 className="font-semibold mb-1 text-sm leading-snug">{exp.role}</h4>
                <p className="text-sm text-muted">{exp.company}</p>
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-accent-blue/10 flex items-center justify-center text-xs font-mono text-accent-blue">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </GlassCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
