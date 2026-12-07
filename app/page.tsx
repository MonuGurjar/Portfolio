"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import SystemStatus from "@/components/SystemStatus";
import AiModelsState from "@/components/AiModelsState";
import GithubDaemon from "@/components/GithubDaemon";
import ArchitectureMap from "@/components/ArchitectureMap";
import ExpertiseStats from "@/components/ExpertiseStats";
import WorkflowDaemon from "@/components/WorkflowDaemon";
import LiveLogsDaemon from "@/components/LiveLogsDaemon";
import ProjectRepository from "@/components/ProjectRepository";
import ContactPanel from "@/components/ContactPanel";
import Footer from "@/components/Footer";
import CaseStudyModal from "@/components/CaseStudyModal";
import CommandPalette from "@/components/CommandPalette";
import VoidAssistant from "@/components/VoidAssistant";
import BootSequence from "@/components/BootSequence";
import Reveal from "@/components/Reveal";
import { CASE_STUDIES } from "@/data/portfolioData";
import { CaseStudy } from "@/types";

export default function Home() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Ctrl+K keybinding listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleOpenCaseStudy = (id: string) => {
    const study = CASE_STUDIES[id];
    if (study) {
      setSelectedCaseStudy(study);
    }
  };

  const scrollToTerminal = () => {
    document.getElementById("interactive-terminal")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <BootSequence />

      <Navbar
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onScrollToTerminal={scrollToTerminal}
      />

      <main className="flex-grow pt-24 px-6 pb-12 w-full max-w-[1440px] mx-auto space-y-8">
        {/* 1. Hero */}
        <Hero />

        {/* 2. Interactive Terminal */}
        <Reveal>
          <InteractiveTerminal onOpenCaseStudy={handleOpenCaseStudy} />
        </Reveal>

        {/* 3. System Status & AI Models Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal>
            <SystemStatus />
          </Reveal>
          <Reveal delay={60}>
            <AiModelsState />
          </Reveal>
        </div>

        {/* 4. GitHub Daemon */}
        <Reveal>
          <GithubDaemon />
        </Reveal>

        {/* 5. System Architecture Map */}
        <Reveal>
          <ArchitectureMap />
        </Reveal>

        {/* 6. Expertise Stats & Workflow Daemon */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal>
            <ExpertiseStats />
          </Reveal>
          <Reveal delay={60}>
            <WorkflowDaemon />
          </Reveal>
        </div>

        {/* 7. Live Logs Daemon */}
        <Reveal>
          <LiveLogsDaemon />
        </Reveal>

        {/* 8. Featured Projects */}
        <Reveal>
          <ProjectRepository onOpenCaseStudy={handleOpenCaseStudy} />
        </Reveal>

        {/* 9. Contact Panel */}
        <Reveal>
          <ContactPanel />
        </Reveal>
      </main>

      <Footer onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />

      {/* Case Study Modal */}
      <CaseStudyModal
        study={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />

      {/* Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onOpenCaseStudy={handleOpenCaseStudy}
        onScrollToTerminal={scrollToTerminal}
      />

      {/* VOID Assistant Floating Widget */}
      <VoidAssistant />
    </>
  );
}
