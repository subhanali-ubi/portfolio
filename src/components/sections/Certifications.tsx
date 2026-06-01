"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { certifications } from "@/data/certifications";
import { SiKubernetes, SiTerraform, SiMongodb } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { IconType } from "react-icons";

const certIcons: Record<string, IconType> = {
  aws: FaAws,
  kubernetes: SiKubernetes,
  terraform: SiTerraform,
  mongodb: SiMongodb,
  meta: FaAws,
};

export function Certifications() {
  return (
    <section id="certifications" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Certifications"
          title="Verified Expertise"
          description="Industry-recognized certifications validating cloud and development skills."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => {
            const Icon = certIcons[cert.icon] || FaAws;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="group relative overflow-hidden h-full">
                  <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  <div className="relative">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-xs font-mono text-muted">{cert.date}</span>
                    </div>
                    <h3 className="font-semibold text-base mb-1 group-hover:text-accent-cyan transition-colors leading-snug">
                      {cert.name}
                    </h3>
                    <p className="text-sm text-muted mb-3">{cert.issuer}</p>
                    <p className="text-xs font-mono text-muted/60">ID: {cert.credentialId}</p>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
