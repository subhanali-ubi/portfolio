"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ParticleField } from "@/components/effects/ParticleField";
import { CosmicBackground } from "@/components/effects/CosmicBackground";
import { MouseGlow } from "@/components/effects/MouseGlow";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TechStack } from "@/components/sections/TechStack";
import { Projects } from "@/components/sections/Projects";
import { Architecture } from "@/components/sections/Architecture";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { CommandPalette } from "@/components/features/CommandPalette";
import { AIAssistant } from "@/components/features/AIAssistant";
import { Terminal } from "@/components/features/Terminal";
import { DeploymentPipeline } from "@/components/features/DeploymentPipeline";
import { useTheme } from "@/components/providers/ThemeProvider";

export function PortfolioPage() {
  const [loaded, setLoaded] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const { toggleTheme } = useTheme();

  const handleLoadComplete = useCallback(() => setLoaded(true), []);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}

      <AnimatePresence>
        {loaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <CosmicBackground />
            <ParticleField count={42} />
            <MouseGlow />
            <Navbar />

            <main>
              <Hero />
              <About />
              <TechStack />
              <Projects />
              <Architecture />
              <DeploymentPipeline />
              <ExperienceTimeline />
              <Certifications />
              <Contact />
            </main>

            <Footer />

            <CommandPalette
              onToggleTheme={toggleTheme}
              onOpenTerminal={() => setTerminalOpen(true)}
            />
            <AIAssistant />
            <Terminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
