"use client";

import { motion } from "framer-motion";
import { FaLinkedin } from "react-icons/fa";
import { profile } from "@/data/profile";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const initials = profile.name.split(" ").map((n) => n[0]).join("");

  return (
    <footer className="relative border-t border-[var(--border-subtle)] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="gradient-orb w-96 h-96 bg-accent-purple/10 -bottom-48 left-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-purple)] flex items-center justify-center text-[var(--cta-text)] font-bold text-sm">
                {initials}
              </div>
              <span className="font-bold text-xl">{profile.name}</span>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              {profile.designation} — building scalable cloud-native systems with MERN stack and AWS.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-[var(--accent-cyan)]">Navigation</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-muted hover:text-[var(--accent-cyan)] transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-[var(--accent-cyan)]">Connect</h4>
            <div className="flex gap-3">
              <motion.a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:border-[var(--accent-cyan)]/30 hover:text-[var(--accent-cyan)] transition-all"
                whileHover={{ scale: 1.1, y: -2 }}
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-4 h-4" />
              </motion.a>
            </div>
            <p className="text-muted text-sm mt-4">{profile.location}</p>
          </div>
        </div>

        <div className="border-t border-[var(--border-subtle)] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="text-xs font-mono text-muted/60">
            Built with Next.js &middot; TypeScript &middot; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
