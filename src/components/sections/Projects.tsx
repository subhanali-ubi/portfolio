"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { NeonButton } from "@/components/ui/NeonButton";
import { projects, projectCategories, type Project } from "@/data/projects";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { HiX } from "react-icons/hi";

function ProjectCard({ project, onSelect }: { project: Project; onSelect: (p: Project) => void }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * 10, y: -x * 10 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={{ transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <GlassCard
        glow
        className={`group cursor-pointer h-full bg-gradient-to-br ${project.gradient}`}
        onClick={() => onSelect(project)}
      >
        <div className="flex items-start justify-between mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-mono bg-accent-blue/10 text-accent-cyan border border-accent-cyan/20">
            {project.category}
          </span>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <a href={project.githubUrl} onClick={(e) => e.stopPropagation()} className="p-2 rounded-lg glass hover:text-accent-cyan">
              <FaGithub className="w-4 h-4" />
            </a>
            <a href={project.liveUrl} onClick={(e) => e.stopPropagation()} className="p-2 rounded-lg glass hover:text-accent-cyan">
              <FaExternalLinkAlt className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <h3 className="text-xl font-bold mb-2 group-hover:text-accent-cyan transition-colors">{project.title}</h3>
        <p className="text-sm text-muted mb-6 leading-relaxed">{project.description}</p>

        {project.stats && project.stats.length > 0 && (
          <div className="grid grid-cols-3 gap-3 mb-6">
            {project.stats.map((stat) => (
              <div key={stat.label} className="text-center p-2 rounded-lg bg-white/5">
                <div className="text-lg font-bold text-accent-cyan">{stat.value}</div>
                <div className="text-xs text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="px-2 py-1 rounded-md text-xs font-mono bg-white/5 text-muted">
              {t}
            </span>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-card rounded-2xl p-8"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/5" aria-label="Close">
          <HiX className="w-5 h-5" />
        </button>

        <span className="text-xs font-mono text-accent-cyan">{project.category}</span>
        <h3 className="text-2xl font-bold mt-2 mb-4">{project.title}</h3>
        <p className="text-muted leading-relaxed mb-6">{project.longDescription}</p>

        <div className="space-y-4 mb-8">
          {(["frontend", "backend", "infrastructure"] as const).map((layer) => (
            <div key={layer}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-accent-cyan mb-2 capitalize">{layer}</h4>
              <div className="flex flex-wrap gap-2">
                {project.architecture[layer].map((item) => (
                  <span key={item} className="px-3 py-1.5 rounded-lg text-xs glass">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-accent-purple mb-2">Highlights</h4>
          <ul className="space-y-2">
            {project.architecture.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-muted">
                <span className="text-accent-cyan mt-1">▸</span>{h}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-3">
          <NeonButton href={project.liveUrl} variant="primary" icon={<FaExternalLinkAlt className="w-4 h-4" />}>
            Live Demo
          </NeonButton>
          <NeonButton href={project.githubUrl} variant="secondary" icon={<FaGithub className="w-4 h-4" />}>
            GitHub
          </NeonButton>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = projects.filter((p) => {
    const matchCategory = filter === "All" || p.category === filter;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.tech.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchCategory && matchSearch;
  });

  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Portfolio"
          title="Featured Projects"
          description="Production-grade applications showcasing full-stack engineering and cloud architecture."
        />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap justify-center gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-sm transition-all ${
                  filter === cat
                    ? "bg-accent-blue/20 text-accent-cyan border border-accent-cyan/30"
                    : "glass text-muted hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2.5 rounded-xl glass text-sm w-full sm:w-64 focus:outline-none focus:border-accent-cyan/50 transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={setSelected} />
          ))}
        </div>

        <AnimatePresence>
          {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
        </AnimatePresence>
      </div>
    </section>
  );
}
