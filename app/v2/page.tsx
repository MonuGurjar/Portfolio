"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  PROFILE_INFO,
  PROJECTS,
  CASE_STUDIES,
  PRODUCTION_ENDPOINTS,
  WORKSTATION_SPECS,
  AI_MODELS,
  LOG_MESSAGES,
} from "@/data/portfolioData";
import { Project, CaseStudy } from "@/types";
import CyberCanvas, { CyberFxMode } from "@/components/v2/CyberCanvas";
import ScrambleText from "@/components/v2/ScrambleText";
import HoloCard from "@/components/v2/HoloCard";
import CyberTerminalDeck from "@/components/v2/CyberTerminalDeck";
import CyberCaseStudyModal from "@/components/v2/CyberCaseStudyModal";
import {
  Activity,
  ArrowUpRight,
  Cpu,
  GitBranch,
  Globe,
  Radio,
  Shield,
  Terminal,
  Zap,
} from "lucide-react";

export default function V2CyberdeckPage() {
  const [fxMode, setFxMode] = useState<CyberFxMode>("neural");
  const [fps, setFps] = useState(60);
  const [clock, setClock] = useState("");
  const [logIndex, setLogIndex] = useState(0);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Real-time FPS meter
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      frameCount++;
      if (now - lastTime >= 1000) {
        setFps(Math.round((frameCount * 1000) / (now - lastTime)));
        frameCount = 0;
        lastTime = now;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Live kernel clock + log stream ticker
  useEffect(() => {
    const updateClock = () => {
      setClock(new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC");
    };
    updateClock();
    const clockTimer = setInterval(updateClock, 1000);
    const logTimer = setInterval(() => {
      setLogIndex((prev) => (prev + 1) % LOG_MESSAGES.length);
    }, 3200);
    return () => {
      clearInterval(clockTimer);
      clearInterval(logTimer);
    };
  }, []);

  const handleInspectCaseStudy = (studyId: string, project: Project) => {
    const study = CASE_STUDIES[studyId];
    if (study) {
      setSelectedStudy(study);
      setSelectedProject(project);
    }
  };

  const handleSelectStudyInModal = (studyId: string) => {
    const study = CASE_STUDIES[studyId];
    if (study) {
      setSelectedStudy(study);
    }
  };

  const handleCloseModal = useCallback(() => {
    setSelectedStudy(null);
    setSelectedProject(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#050807] text-zinc-100 relative overflow-x-hidden selection:bg-[#00e639] selection:text-black">
      {/* Full-bleed Interactive Canvas FX */}
      <CyberCanvas mode={fxMode} />

      {/* Top Cyberdeck HUD Bar */}
      <header className="sticky top-0 z-50 border-b border-[#00e639]/35 bg-[#050807]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-[#00e639] animate-pulse" />
              <span className="font-bold text-[#00e639] tracking-wider">
                CYBERDECK_V2
              </span>
            </div>
            <span className="hidden sm:inline text-zinc-500">|</span>
            <span className="hidden sm:inline text-[#7df4ff]">
              FPS: <strong className="tabular-nums">{fps}</strong>
            </span>
            <span className="hidden lg:inline text-zinc-400 tabular-nums">
              {clock || "SYNCING_UTC..."}
            </span>
          </div>

          {/* Canvas FX Mode Switcher */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-zinc-400 mr-1 hidden sm:inline">
              CANVAS_FX:
            </span>
            {(["neural", "matrix", "warp"] as CyberFxMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFxMode(mode)}
                className={`px-2.5 py-1 text-[11px] uppercase border transition-all cursor-pointer ${
                  fxMode === mode
                    ? "border-[#00e639] bg-[#00e639] text-black font-bold shadow-[0_0_12px_rgba(0,230,57,0.4)]"
                    : "border-[#00e639]/30 bg-black/50 text-zinc-300 hover:border-[#7df4ff] hover:text-[#7df4ff]"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Route Switcher */}
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="border border-white/15 bg-black/60 px-2.5 py-1 text-[11px] text-zinc-300 hover:border-[#00e639] hover:text-[#00e639]"
            >
              [CLASSIC /]
            </Link>
            <Link
              href="/v1"
              className="border border-[#7df4ff]/40 bg-[#7df4ff]/10 px-2.5 py-1 text-[11px] text-[#7df4ff] hover:bg-[#7df4ff]/20"
            >
              [MOTION /v1]
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-14">
        {/* 1. CYBERDECK HERO + LIVE TELEMETRY */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 border border-[#00e639]/40 bg-[#060908]/85 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 border border-[#00e639]/40 bg-[#00e639]/10 px-3 py-1 text-[11px] font-mono text-[#00e639]">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>KERNEL_ONLINE // {PROFILE_INFO.realName.toUpperCase()}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-mono font-black tracking-tight text-white leading-tight">
                <ScrambleText
                  text={PROFILE_INFO.name.toUpperCase()}
                  speedMs={28}
                />
              </h1>

              <p className="text-sm sm:text-base font-mono text-[#7df4ff]">
                <ScrambleText text={PROFILE_INFO.tagline} speedMs={16} />
              </p>

              <p className="text-xs sm:text-sm font-mono text-zinc-300 leading-relaxed">
                {PROFILE_INFO.focus} //{" "}
                <span className="text-[#00e639]">{PROFILE_INFO.environment}</span>
              </p>
            </div>

            <div className="space-y-4">
              <div className="border border-[#00e639]/25 bg-black/60 p-3 font-mono text-xs text-zinc-300 flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-[#00e639] shrink-0 animate-pulse" />
                <span className="truncate">
                  <span className="text-[#00e639] mr-2">[TELEMETRY]</span>
                  <ScrambleText
                    text={LOG_MESSAGES[logIndex]}
                    triggerKey={logIndex}
                    speedMs={14}
                  />
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <a
                  href={PROFILE_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#00e639] bg-[#00e639] px-4 py-2 font-bold text-black hover:bg-[#72ff70] transition-colors"
                >
                  <GitBranch className="w-4 h-4" />
                  GITHUB_NODE
                </a>
                <a
                  href={PROFILE_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#7df4ff]/50 bg-[#7df4ff]/10 px-4 py-2 text-[#7df4ff] hover:bg-[#7df4ff]/20 transition-colors"
                >
                  LINKEDIN_UPLINK
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Streaming Terminal Deck */}
          <div className="lg:col-span-5">
            <CyberTerminalDeck />
          </div>
        </section>

        {/* 2. HOLOGRAPHIC PROJECT ECOSYSTEMS */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#00e639]/30 pb-3">
            <div className="flex items-center gap-2.5 font-mono">
              <Terminal className="w-5 h-5 text-[#00e639]" />
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                DEPLOYED_ECOSYSTEMS [{PROJECTS.length}]
              </h2>
            </div>
            <span className="text-xs font-mono text-[#7df4ff]">
              HOVER_FOR_HOLO_SPOTLIGHT // CLICK_DECRYPT_SPEC
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROJECTS.map((project, idx) => (
              <HoloCard
                key={project.id}
                project={project}
                index={idx}
                onInspectCaseStudy={handleInspectCaseStudy}
              />
            ))}
          </div>
        </section>

        {/* 3. PRODUCTION ENDPOINTS & AI PIPELINES */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Endpoints */}
          <div className="lg:col-span-7 border border-[#00e639]/30 bg-[#060908]/85 backdrop-blur-md p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#00e639]/25 pb-2.5 font-mono">
              <div className="flex items-center gap-2 text-[#00e639] text-sm font-bold">
                <Globe className="w-4 h-4" />
                PRODUCTION_ENDPOINTS
              </div>
              <span className="text-[10px] text-zinc-400">TLS 1.3 VERIFIED</span>
            </div>

            <div className="space-y-2.5">
              {PRODUCTION_ENDPOINTS.map((ep) => (
                <a
                  key={ep.domain}
                  href={ep.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 border border-white/10 bg-black/50 p-3 font-mono hover:border-[#00e639]/70 transition-colors"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white group-hover:text-[#00e639]">
                        {ep.name}
                      </span>
                      <span className="text-[10px] text-[#7df4ff]">
                        {ep.domain}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400">{ep.service}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`border px-2 py-0.5 text-[10px] ${ep.statusColor}`}
                    >
                      {ep.status}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#00e639]" />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* AI Pipelines + Workstation Specs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#7df4ff]/30 bg-[#060908]/85 backdrop-blur-md p-5 space-y-3">
              <div className="flex items-center gap-2 border-b border-[#7df4ff]/25 pb-2.5 font-mono text-sm font-bold text-[#7df4ff]">
                <Zap className="w-4 h-4" />
                AI_&_DAEMON_STATE
              </div>
              <div className="space-y-2">
                {AI_MODELS.map((m) => (
                  <div
                    key={m.name}
                    className="flex items-center justify-between gap-2 border border-white/10 bg-black/50 px-3 py-2 font-mono"
                  >
                    <div>
                      <p className="text-xs font-bold text-white">{m.name}</p>
                      <p className="text-[10px] text-zinc-400">{m.specs}</p>
                    </div>
                    <span className="border border-[#00e639]/50 bg-[#00e639]/10 px-2 py-0.5 text-[10px] text-[#00e639] shrink-0">
                      {m.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#00e639]/30 bg-[#060908]/85 backdrop-blur-md p-5 space-y-3">
              <div className="flex items-center gap-2 border-b border-[#00e639]/25 pb-2.5 font-mono text-sm font-bold text-[#00e639]">
                <Cpu className="w-4 h-4" />
                HARDWARE_REGISTERS
              </div>
              <div className="space-y-2">
                {WORKSTATION_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="border border-white/10 bg-black/50 p-2.5 font-mono space-y-0.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] text-zinc-400 uppercase">
                        {spec.label}
                      </span>
                      <span className="text-xs font-bold text-[#7df4ff]">
                        {spec.value}
                      </span>
                    </div>
                    <p className="text-[10px] text-zinc-400">{spec.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#00e639]/25 pt-6 pb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#00e639]" />
            <span>
              {PROFILE_INFO.name} // {PROFILE_INFO.philosophy}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-[#00e639]">
              / (Classic)
            </Link>
            <Link href="/v1" className="hover:text-[#7df4ff]">
              /v1 (Framer Motion)
            </Link>
          </div>
        </footer>
      </main>

      {/* CRT Animated Case Study Modal */}
      <CyberCaseStudyModal
        study={selectedStudy}
        project={selectedProject}
        onSelectStudy={handleSelectStudyInModal}
        onClose={handleCloseModal}
      />
    </div>
  );
}
