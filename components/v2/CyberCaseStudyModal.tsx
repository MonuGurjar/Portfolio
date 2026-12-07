"use client";

import { useEffect, useRef } from "react";
import { CaseStudy, Project } from "@/types";
import { CASE_STUDIES } from "@/data/portfolioData";
import ScrambleText from "./ScrambleText";
import { GitBranch, ArrowUpRight, ShieldCheck, Cpu } from "lucide-react";

interface CyberCaseStudyModalProps {
  study: CaseStudy | null;
  project: Project | null;
  onSelectStudy: (studyId: string) => void;
  onClose: () => void;
}

export default function CyberCaseStudyModal({
  study,
  project,
  onSelectStudy,
  onClose,
}: CyberCaseStudyModalProps) {
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [study?.id]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (study) {
      window.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md motion-modal-backdrop">
      <div className="relative w-full max-w-3xl max-h-[88vh] flex flex-col border-2 border-[#00e639] bg-[#060908] shadow-[0_0_50px_rgba(0,230,57,0.25)] motion-modal-panel overflow-hidden">
        {/* CRT Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#00e639]/40 bg-[#00e639]/10 px-5 py-3">
          <div className="flex items-center gap-2.5">
            <Cpu className="w-4 h-4 text-[#00e639] animate-pulse" />
            <span className="text-xs font-mono font-bold text-[#00e639] tracking-widest">
              KERNEL_DOSSIER // {study.id.toUpperCase()}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dossier"
            className="border border-[#00e639]/50 px-2 py-1 text-xs font-mono text-[#00e639] hover:bg-[#00e639] hover:text-black transition-colors cursor-pointer"
          >
            [X]
          </button>
        </div>

        {/* Sub-module selector */}
        {project?.items && project.items.length > 0 && (
          <div className="flex flex-wrap gap-2 px-5 py-2.5 border-b border-[#00e639]/25 bg-black/50">
            {project.items.map((item) => {
              if (!CASE_STUDIES[item.caseStudyId]) return null;
              const active = item.caseStudyId === study.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectStudy(item.caseStudyId)}
                  className={`px-2.5 py-1 text-xs font-mono border cursor-pointer transition-colors ${
                    active
                      ? "border-[#00e639] bg-[#00e639] text-black font-bold"
                      : "border-[#00e639]/30 text-zinc-400 hover:text-[#00e639]"
                  }`}
                >
                  ./{item.tabLabel}
                </button>
              );
            })}
          </div>
        )}

        {/* Dossier Content */}
        <div
          ref={scrollBodyRef}
          className="flex-1 overflow-y-auto p-6 font-mono terminal-scroll"
        >
          <div key={study.id} className="space-y-5 motion-module-swap">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#7df4ff]">
              <ScrambleText text={study.title} triggerKey={study.id} speedMs={16} />
            </h2>
          </div>

          <div className="border border-[#00e639]/25 bg-black/60 p-4 space-y-1.5">
            <p className="text-[11px] text-[#00e639] uppercase">[01 // OVERVIEW]</p>
            <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
              {study.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-rose-500/30 bg-rose-950/15 p-4 space-y-1.5">
              <p className="text-[11px] text-rose-400 uppercase">[02 // PROBLEM_SPACE]</p>
              <p className="text-xs text-zinc-300 leading-relaxed">{study.problem}</p>
            </div>
            <div className="border border-[#00e639]/30 bg-[#00e639]/5 p-4 space-y-1.5">
              <p className="text-[11px] text-[#00e639] uppercase">[03 // BENCHMARK]</p>
              <p className="text-xs text-zinc-200 leading-relaxed">{study.accuracy}</p>
            </div>
          </div>

          <div className="border border-[#7df4ff]/30 bg-[#7df4ff]/5 p-4 space-y-1.5">
            <p className="text-[11px] text-[#7df4ff] uppercase">[04 // ARCHITECTURE_PIPE]</p>
            <p className="text-xs text-zinc-100 leading-relaxed break-words">
              {study.architecture}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] text-[#00e639] uppercase">[05 // CAPABILITIES]</p>
            <ul className="space-y-2">
              {study.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 text-xs text-zinc-200 border border-white/10 bg-black/40 p-2.5"
                >
                  <ShieldCheck className="w-4 h-4 text-[#00e639] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-amber-500/30 bg-amber-950/15 p-4 space-y-1.5">
            <p className="text-[11px] text-amber-400 uppercase">[06 // CHALLENGES]</p>
            <p className="text-xs text-zinc-300 leading-relaxed">{study.challenges}</p>
          </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#00e639]/30 bg-black/80 px-5 py-3 font-mono">
          <div className="flex items-center gap-3">
            <a
              href={study.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-xs text-white hover:border-[#00e639] hover:text-[#00e639]"
            >
              <GitBranch className="w-3.5 h-3.5" />
              SOURCE_REPO
            </a>
            {study.demo && (
              <a
                href={study.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#00e639] px-3 py-1.5 text-xs font-bold text-black hover:bg-[#72ff70]"
              >
                OPEN_ENDPOINT
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
          <span className="text-[11px] text-zinc-500">ESC_TO_ABORT</span>
        </div>
      </div>
    </div>
  );
}
