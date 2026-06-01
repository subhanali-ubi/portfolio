"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineSearch, HiOutlineTerminal, HiOutlineMoon, HiOutlineSun } from "react-icons/hi";

const commands = [
  { id: "home", label: "Go to Home", action: "#hero", icon: "🏠" },
  { id: "about", label: "Go to About", action: "#about", icon: "👤" },
  { id: "projects", label: "View Projects", action: "#projects", icon: "🚀" },
  { id: "stack", label: "Tech Stack", action: "#stack", icon: "⚡" },
  { id: "architecture", label: "Architecture", action: "#architecture", icon: "☁️" },
  { id: "experience", label: "Experience", action: "#experience", icon: "📈" },
  { id: "contact", label: "Contact Me", action: "#contact", icon: "✉️" },
  { id: "theme", label: "Toggle Theme", action: "theme", icon: "🌓" },
  { id: "terminal", label: "Open Terminal", action: "terminal", icon: "⌨️" },
];

interface CommandPaletteProps {
  onToggleTheme: () => void;
  onOpenTerminal: () => void;
}

export function CommandPalette({ onToggleTheme, onOpenTerminal }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  const execute = useCallback(
    (cmd: (typeof commands)[0]) => {
      if (cmd.action === "theme") onToggleTheme();
      else if (cmd.action === "terminal") onOpenTerminal();
      else window.location.hash = cmd.action;
      setOpen(false);
      setQuery("");
    },
    [onToggleTheme, onOpenTerminal]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((s) => Math.min(s + 1, filtered.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((s) => Math.max(s - 1, 0));
      }
      if (e.key === "Enter" && filtered[selected]) {
        execute(filtered[selected]);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, filtered, selected, execute]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 left-6 z-40 hidden md:flex items-center gap-2 px-4 py-2.5 rounded-xl glass text-sm text-muted hover:text-accent-cyan transition-all"
      >
        <HiOutlineSearch className="w-4 h-4" />
        <span>Search...</span>
        <kbd className="ml-2 px-1.5 py-0.5 rounded bg-white/5 text-xs font-mono">⌘K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-start justify-center pt-[20vh] px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              className="relative w-full max-w-lg glass-card rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(59,130,246,0.2)]"
              initial={{ scale: 0.95, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -20 }}
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
                <HiOutlineSearch className="w-5 h-5 text-muted" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
                  placeholder="Type a command or search..."
                  className="flex-1 bg-transparent text-sm focus:outline-none"
                />
              </div>
              <div className="max-h-64 overflow-y-auto py-2">
                {filtered.map((cmd, i) => (
                  <button
                    key={cmd.id}
                    onClick={() => execute(cmd)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                      i === selected ? "bg-accent-blue/10 text-accent-cyan" : "hover:bg-white/5"
                    }`}
                  >
                    <span>{cmd.icon}</span>
                    <span>{cmd.label}</span>
                  </button>
                ))}
                {filtered.length === 0 && (
                  <p className="px-4 py-6 text-sm text-muted text-center">No results found</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
