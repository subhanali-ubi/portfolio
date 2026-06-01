"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { techCategories, type TechCategory } from "@/data/techStack";
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiMui, SiAntdesign,
  SiNodedotjs, SiExpress, SiGraphql,
  SiFirebase, SiDocker,
  SiMongodb, SiPostgresql, SiRedis,
  SiGithub, SiPostman, SiTerraform, SiChartdotjs,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { HiOutlineServer, HiOutlineCloudUpload } from "react-icons/hi";
import { IconType } from "react-icons";

const iconMap: Record<string, IconType> = {
  react: SiReact, nextjs: SiNextdotjs, typescript: SiTypescript, tailwind: SiTailwindcss,
  mui: SiMui, antd: SiAntdesign,
  nodejs: SiNodedotjs, express: SiExpress, graphql: SiGraphql, rest: HiOutlineServer,
  aws: FaAws, cloudfront: FaAws, s3: FaAws, firebase: SiFirebase,
  docker: SiDocker, cicd: HiOutlineCloudUpload,
  mongodb: SiMongodb, postgresql: SiPostgresql, redis: SiRedis,
  github: SiGithub, postman: SiPostman, terraform: SiTerraform, chartjs: SiChartdotjs,
};

const categories = Object.keys(techCategories) as TechCategory[];

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState<TechCategory>("Frontend");
  const [flipped, setFlipped] = useState<string | null>(null);

  return (
    <section id="stack" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Tech Stack"
          title="Tools & Technologies"
          description="Technologies I use to build scalable cloud-native applications and modern digital products."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-purple)] text-[var(--cta-text)] shadow-[0_0_20px_rgba(var(--accent-cyan-rgb),0.25)]"
                  : "glass text-muted hover:text-foreground hover:border-[var(--accent-cyan)]/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {techCategories[activeCategory].map((tech, i) => {
              const Icon = iconMap[tech.icon] || SiReact;
              const isFlipped = flipped === tech.name;

              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  className="perspective-1000"
                  style={{ perspective: "1000px" }}
                  onClick={() => setFlipped(isFlipped ? null : tech.name)}
                >
                  <motion.div
                    className="relative cursor-pointer h-40"
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.5 }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <GlassCard
                      className="absolute inset-0 flex flex-col items-center justify-center group"
                      style={{ backfaceVisibility: "hidden" }}
                    >
                      <Icon className="w-10 h-10 mb-3 text-accent-cyan group-hover:scale-110 transition-transform" />
                      <h4 className="font-semibold text-base">{tech.name}</h4>
                    </GlassCard>

                    <GlassCard
                      className="absolute inset-0 flex flex-col items-center justify-center px-4"
                      style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                    >
                      <Icon className="w-8 h-8 mb-2 text-accent-purple" />
                      <p className="text-sm text-muted text-center leading-relaxed">{tech.description}</p>
                    </GlassCard>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
