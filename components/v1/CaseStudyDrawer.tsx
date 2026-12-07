"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CaseStudy, Project } from "@/types";
import { CASE_STUDIES } from "@/data/portfolioData";
import {
  X,
  GitBranch,
  ArrowUpRight,
  Cpu,
  AlertTriangle,
  CheckCircle2,
  Database,
  Layers,
  Target,
} from "lucide-react";

interface CaseStudyDrawerProps {
  study: CaseStudy | null;
  project: Project | null;
  onSelectStudy: (studyId: string) => void;
  onClose: () => void;
}

export default function CaseStudyDrawer({
  study,
  project,
  onSelectStudy,
  onClose,
}: CaseStudyDrawerProps) {
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [study?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (study) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Slide-over Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="relative z-10 w-full max-w-2xl h-full bg-[#0b0c10] border-l border-white/15 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Sticky Header */}
            <div className="p-6 border-b border-white/10 bg-[#0b0c10]/90 backdrop-blur-xl flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#00e639]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00e639]" />
                  Engineering Case Study
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                  {study.title}
                </h2>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                aria-label="Close case study"
                className="rounded-xl border border-white/15 bg-white/5 p-2 text-zinc-300 hover:text-white hover:border-white/30 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Sub-module switcher if project has multiple items */}
            {project?.items && project.items.length > 0 && (
              <div className="px-6 py-3 border-b border-white/10 bg-white/[0.02] flex flex-wrap gap-2">
                {project.items.map((item) => {
                  const isActive = item.caseStudyId === study.id;
                  const exists = Boolean(CASE_STUDIES[item.caseStudyId]);
                  if (!exists) return null;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectStudy(item.caseStudyId)}
                      className={`relative px-3 py-1.5 text-xs font-mono rounded-lg transition-colors cursor-pointer ${
                        isActive
                          ? "text-black font-semibold"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="v1-drawer-tab"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-lg bg-[#00e639]"
                        />
                      )}
                      <span className="relative z-10">{item.tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Scrollable Body */}
            <div
              ref={scrollBodyRef}
              className="flex-1 overflow-y-auto p-6 space-y-6 terminal-scroll"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={study.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  {/* Overview */}
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#7df4ff]">
                      <Layers className="w-4 h-4" />
                      System Overview
                    </div>
                    <p className="text-sm text-zinc-200 leading-relaxed">
                      {study.overview}
                    </p>
                  </div>

                  {/* Problem & Accuracy Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.04] p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-rose-400">
                        <AlertTriangle className="w-4 h-4" />
                        Problem Statement
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        {study.problem}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#00e639]/25 bg-[#00e639]/[0.05] p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00e639]">
                        <Target className="w-4 h-4" />
                        Benchmark & Outcome
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                        {study.accuracy}
                      </p>
                    </div>
                  </div>

                  {/* Architecture */}
                  <div className="rounded-2xl border border-[#7df4ff]/25 bg-[#7df4ff]/[0.04] p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#7df4ff]">
                      <Cpu className="w-4 h-4" />
                      Architecture Pipeline
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-zinc-100 leading-relaxed break-words">
                      {study.architecture}
                    </p>
                  </div>

                  {/* Dataset & Model */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400">
                        <Database className="w-3.5 h-3.5" />
                        Data & Signals
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {study.dataset}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
                      <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                        Core Engine / Model
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {study.model}
                      </p>
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      Key Capabilities
                    </h3>
                    <ul className="space-y-2.5">
                      {study.features.map((feat, i) => (
                        <motion.li
                          key={feat}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.06 }}
                          className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-sm text-zinc-200"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#00e639] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Engineering Challenges */}
                  <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-4 space-y-1.5">
                    <div className="text-xs font-mono uppercase tracking-wider text-amber-400">
                      Engineering Challenges
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {study.challenges}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Links */}
            <div className="p-5 border-t border-white/10 bg-[#0b0c10]/95 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <a
                  href={study.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-mono text-white hover:bg-white/10 transition-colors"
                >
                  <GitBranch className="w-4 h-4" />
                  Inspect Repository
                </a>
                {study.demo && (
                  <a
                    href={study.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#00e639] px-4 py-2 text-xs font-mono font-semibold text-black hover:bg-[#72ff70] transition-colors"
                  >
                    Launch Live Demo
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-mono text-zinc-400 hover:text-white cursor-pointer"
              >
                ESC to close
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
