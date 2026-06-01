"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  SiReact, SiNextdotjs, SiNodedotjs,
  SiMongodb, SiFirebase, SiRedis, SiDocker, SiGithub,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { IconType } from "react-icons";

interface Node {
  id: string;
  label: string;
  icon: IconType;
  x: number;
  y: number;
  color: string;
}

const nodes: Node[] = [
  { id: "frontend", label: "Next.js Frontend", icon: SiNextdotjs, x: 50, y: 15, color: "#ffffff" },
  { id: "react", label: "React SPA", icon: SiReact, x: 20, y: 30, color: "#61DAFB" },
  { id: "cloudfront", label: "CloudFront CDN", icon: FaAws, x: 80, y: 30, color: "#FF9900" },
  { id: "api", label: "Node.js API", icon: SiNodedotjs, x: 50, y: 45, color: "#68A063" },
  { id: "s3", label: "AWS S3", icon: FaAws, x: 15, y: 60, color: "#FF9900" },
  { id: "mongodb", label: "MongoDB", icon: SiMongodb, x: 40, y: 70, color: "#47A248" },
  { id: "firebase", label: "Firebase", icon: SiFirebase, x: 65, y: 70, color: "#FFCA28" },
  { id: "redis", label: "Redis Cache", icon: SiRedis, x: 85, y: 55, color: "#DC382D" },
  { id: "docker", label: "Docker", icon: SiDocker, x: 30, y: 85, color: "#2496ED" },
  { id: "cicd", label: "CI/CD Pipeline", icon: SiGithub, x: 70, y: 85, color: "#ffffff" },
];

const connections = [
  ["frontend", "api"], ["frontend", "cloudfront"], ["react", "frontend"],
  ["cloudfront", "api"], ["api", "mongodb"], ["api", "firebase"],
  ["api", "redis"], ["api", "s3"], ["api", "docker"],
  ["docker", "cicd"], ["mongodb", "docker"], ["firebase", "docker"],
];

export function Architecture() {
  const getNode = (id: string) => nodes.find((n) => n.id === id)!;

  return (
    <section id="architecture" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Architecture"
          title="Cloud Infrastructure"
          description="Interactive visualization of a production cloud-native architecture."
        />

        <motion.div
          className="relative glass-card rounded-3xl p-8 md:p-12 min-h-[500px]"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {connections.map(([from, to], i) => {
              const n1 = getNode(from);
              const n2 = getNode(to);
              return (
                <motion.line
                  key={`${from}-${to}`}
                  x1={n1.x}
                  y1={n1.y}
                  x2={n2.x}
                  y2={n2.y}
                  stroke="url(#lineGradient)"
                  strokeWidth="0.15"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.4 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                />
              );
            })}
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-cyan)" />
                <stop offset="100%" stopColor="var(--accent-purple)" />
              </linearGradient>
            </defs>
          </svg>

          {nodes.map((node, i) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 group"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, type: "spring" }}
                whileHover={{ scale: 1.15 }}
              >
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl glass flex items-center justify-center group-hover:shadow-[0_0_25px_rgba(var(--accent-cyan-rgb),0.25)] transition-all border border-[var(--border-subtle)] group-hover:border-[var(--accent-cyan)]/30">
                    <Icon className="w-6 h-6 md:w-7 md:h-7" style={{ color: node.color }} />
                  </div>
                  <span className="text-[10px] md:text-xs font-mono text-muted whitespace-nowrap group-hover:text-accent-cyan transition-colors">
                    {node.label}
                  </span>
                </div>
              </motion.div>
            );
          })}

          <motion.div
            className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-6 text-xs font-mono text-muted"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              All systems operational
            </span>
            <span>Latency: optimized</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
