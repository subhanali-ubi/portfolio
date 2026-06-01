"use client";

import { profile } from "@/data/profile";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineSparkles, HiX, HiOutlinePaperAirplane } from "react-icons/hi";

const aiResponses = [
  "Subhan is a Senior Software Engineer and AWS Certified Solutions Architect focused on MERN stack and cloud-native systems.",
  "His expertise includes React, Next.js, Node.js, MongoDB, Firebase, AWS, and building admin dashboards and SaaS platforms.",
  "He has 7+ years of experience across Txend, Ubiquify Digital, BlocTech, Softrix Technologies, and Gamicacloud.",
  "Connect with him on LinkedIn: linkedin.com/in/subhandev",
  "He builds trading platforms, analytics dashboards, cloud admin panels, news platforms, and PMO tools.",
];

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", text: `Hello! I'm ${profile.name}'s portfolio assistant. Ask me about skills, projects, or experience.` },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setTyping(true);

    setTimeout(() => {
      const response = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      setMessages((prev) => [...prev, { role: "assistant", text: response }]);
      setTyping(false);
    }, 1200);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:shadow-[0_0_50px_rgba(59,130,246,0.6)] transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open AI assistant"
      >
        <HiOutlineSparkles className="w-6 h-6 text-white" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed bottom-24 right-6 z-40 w-80 md:w-96"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
          >
            <div className="glass-card rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(59,130,246,0.2)]">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-gradient-to-r from-accent-cyan/10 to-accent-purple/10">
                <div className="flex items-center gap-2">
                  <HiOutlineSparkles className="w-4 h-4 text-accent-cyan" />
                  <span className="text-sm font-semibold">AI Assistant</span>
                </div>
                <button onClick={() => setOpen(false)} aria-label="Close assistant">
                  <HiX className="w-4 h-4 text-muted hover:text-foreground" />
                </button>
              </div>

              <div className="h-64 overflow-y-auto p-4 space-y-3">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] px-3 py-2 rounded-xl text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-accent-blue/20 text-foreground"
                          : "glass text-muted"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {typing && (
                  <div className="flex gap-1 px-3">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full bg-accent-cyan"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              <div className="flex items-center gap-2 px-3 py-3 border-t border-white/5">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask about Subhan..."
                  className="flex-1 px-3 py-2 rounded-xl glass text-sm focus:outline-none focus:border-accent-cyan/50"
                />
                <button
                  onClick={handleSend}
                  className="p-2 rounded-xl bg-accent-blue/20 text-accent-cyan hover:bg-accent-blue/30 transition-colors"
                  aria-label="Send message"
                >
                  <HiOutlinePaperAirplane className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
