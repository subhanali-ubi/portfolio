"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineTerminal, HiX } from "react-icons/hi";
import { profile } from "@/data/profile";

const bootSequence = [
  "Initializing portfolio terminal v2.0...",
  "Loading cloud modules... ✓",
  "Connecting to AWS us-east-1... ✓",
  "Fetching project data... ✓",
  "System ready. Type 'help' for commands.",
];

const commandResponses: Record<string, string | string[]> = {
  help: [
    "Available commands:",
    "  about    — Professional summary",
    "  skills   — Tech stack overview",
    "  projects — List featured projects",
    "  contact  — Contact information",
    "  clear    — Clear terminal",
    "  whoami   — Current user info",
  ],
  about: "Senior Software Engineer & Cloud Architect specializing in MERN stack, AWS, and scalable SaaS systems.",
  skills: "React, Next.js, Node.js, Express, MongoDB, PostgreSQL, AWS, Firebase, Docker, CI/CD, GraphQL",
  projects: [
    "1. Trading Card Platform — Admin, payments, Firebase, real-time",
    "2. Analytics Dashboard — Reports, charts, business metrics",
    "3. Cloud Admin Panel — Roles, auth, API architecture",
    "4. News Platform — Multi-source APIs, search, dynamic feeds",
    "5. PMO Tool — Project management, collaboration, reporting",
  ],
  contact: `LinkedIn: ${profile.linkedinUrl} | Location: ${profile.location}`,
  whoami: "subhan.ali — Senior Software Engineer | Cloud Architect | AWS Certified",
  clear: "__CLEAR__",
};

interface TerminalProps {
  open: boolean;
  onClose: () => void;
}

export function Terminal({ open, onClose }: TerminalProps) {
  const [lines, setLines] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [booted, setBooted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setLines([]);
    setBooted(false);
    let i = 0;
    const interval = setInterval(() => {
      if (i < bootSequence.length) {
        setLines((prev) => [...prev, bootSequence[i]]);
        i++;
      } else {
        clearInterval(interval);
        setBooted(true);
        inputRef.current?.focus();
      }
    }, 300);
    return () => clearInterval(interval);
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    setLines((prev) => [...prev, `$ ${cmd}`]);

    if (trimmed === "clear") {
      setLines([]);
      return;
    }

    const response = commandResponses[trimmed];
    if (response) {
      if (response === "__CLEAR__") {
        setLines([]);
      } else if (Array.isArray(response)) {
        setLines((prev) => [...prev, ...response]);
      } else {
        setLines((prev) => [...prev, response]);
      }
    } else if (trimmed) {
      setLines((prev) => [...prev, `Command not found: ${trimmed}. Type 'help' for available commands.`]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            className="relative w-full max-w-2xl h-[400px] rounded-2xl overflow-hidden border border-accent-cyan/20 shadow-[0_0_60px_rgba(6,182,212,0.15)]"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
          >
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#0d1117] border-b border-white/5">
              <div className="flex items-center gap-2">
                <HiOutlineTerminal className="w-4 h-4 text-accent-cyan" />
                <span className="text-xs font-mono text-muted">portfolio-terminal</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <button onClick={onClose} aria-label="Close terminal">
                  <HiX className="w-4 h-4 text-muted hover:text-foreground" />
                </button>
              </div>
            </div>

            <div
              ref={scrollRef}
              className="h-[calc(100%-44px)] bg-[#0a0e14] p-4 overflow-y-auto font-mono text-sm"
              onClick={() => inputRef.current?.focus()}
            >
              {lines.map((line, i) => (
                <div
                  key={i}
                  className={`mb-1 ${
                    line.startsWith("$") ? "text-accent-cyan" :
                    line.includes("✓") ? "text-green-400" :
                    line.startsWith("  ") ? "text-muted" :
                    "text-green-300/80"
                  }`}
                >
                  {line}
                </div>
              ))}
              {booted && (
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-accent-cyan">$</span>
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleCommand(input);
                        setInput("");
                      }
                    }}
                    className="flex-1 bg-transparent focus:outline-none text-green-300/80 caret-accent-cyan"
                    spellCheck={false}
                  />
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
