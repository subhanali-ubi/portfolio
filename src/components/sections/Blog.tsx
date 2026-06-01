"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { blogPosts } from "@/data/blog";
import { HiOutlineClock, HiOutlineArrowRight } from "react-icons/hi";

export function Blog() {
  return (
    <section id="blog" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Engineering Notes"
          title="Technical Writing"
          description="Deep dives into cloud architecture, scaling, and modern engineering practices."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <GlassCard className="group h-full flex flex-col cursor-pointer hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-accent-purple/10 text-accent-purple border border-accent-purple/20">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <HiOutlineClock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold mb-3 group-hover:text-accent-cyan transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-4 flex-1">{post.excerpt}</p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="text-xs font-mono text-muted/70">#{tag}</span>
                    ))}
                  </div>
                  <span className="flex items-center gap-1 text-sm text-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity">
                    Read <HiOutlineArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
