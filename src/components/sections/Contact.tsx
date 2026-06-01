"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { NeonButton } from "@/components/ui/NeonButton";
import { profile } from "@/data/profile";
import { FaLinkedin } from "react-icons/fa";
import { HiOutlineMail, HiOutlineLocationMarker } from "react-icons/hi";

export function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Contact"
          title="Let's Build Together"
          description="Interested in working together? Reach out via LinkedIn or send a message below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard>
              <h3 className="font-semibold mb-4">Get in Touch</h3>
              <div className="space-y-4">
                {profile.email ? (
                  <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-muted hover:text-accent-cyan transition-colors">
                    <HiOutlineMail className="w-5 h-5 text-accent-cyan" />
                    {profile.email}
                  </a>
                ) : (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted hover:text-accent-cyan transition-colors"
                  >
                    <FaLinkedin className="w-5 h-5 text-accent-cyan" />
                    Connect on LinkedIn
                  </a>
                )}
                <div className="flex items-center gap-3 text-muted">
                  <HiOutlineLocationMarker className="w-5 h-5 text-accent-cyan" />
                  {profile.location}
                </div>
              </div>
            </GlassCard>

            <GlassCard>
              <h3 className="font-semibold mb-4">Social</h3>
              <div className="flex gap-3">
                <motion.a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:text-accent-cyan hover:border-accent-cyan/30 transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-4 h-4" />
                </motion.a>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard glow>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm text-muted mb-2">Name</label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:border-accent-cyan/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-muted mb-2">Email</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:border-accent-cyan/50 transition-colors"
                      placeholder="you@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-muted mb-2">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:border-accent-cyan/50 transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <NeonButton type="submit" variant="primary" className="w-full sm:w-auto">
                  {sent ? "Message Sent ✓" : "Send Message"}
                </NeonButton>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
