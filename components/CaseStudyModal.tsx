"use client";

import { useEffect } from "react";
import { CaseStudy } from "@/types";

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export default function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (study) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 bg-[#0D0D0D]/90 z-[200] flex justify-center items-center p-4 overlay-blur transition-opacity duration-300 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="window-container w-full max-w-4xl max-h-[90vh] flex flex-col shadow-[0_0_50px_rgba(0,230,57,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center border-b border-[#3b4b37] px-4 py-3 bg-[#1c1b1b] sticky top-0 z-10">
          <span className="font-mono text-base md:text-lg text-[#00e639] font-bold truncate">
            {study.title}
          </span>
          <button
            onClick={onClose}
            className="text-[#84967e] hover:text-[#ffb4ab] transition-colors p-1"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto terminal-scroll flex flex-col gap-6 font-mono text-xs md:text-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <strong className="text-[#00e639] block mb-1">Overview</strong>
              <p className="text-[#e5e2e1] leading-relaxed">{study.overview}</p>
            </div>
            <div>
              <strong className="text-[#ffb4ab] block mb-1">Problem Statement</strong>
              <p className="text-[#e5e2e1] leading-relaxed">{study.problem}</p>
            </div>
            <div className="col-span-1 md:col-span-2 border-l-2 border-[#3b4b37] pl-3 py-1">
              <strong className="text-[#7df4ff] block mb-1">Architecture &amp; Flow</strong>
              <p className="text-[#e5e2e1] leading-relaxed">{study.architecture}</p>
            </div>
          </div>

          <hr className="border-[#3b4b37]/40 my-1" />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <strong className="text-[#b9ccb2] block mb-1">Model / Engine</strong>
              <p className="text-[#e5e2e1]">{study.model}</p>
            </div>
            <div>
              <strong className="text-[#b9ccb2] block mb-1">Dataset / Interfaces</strong>
              <p className="text-[#e5e2e1]">{study.dataset}</p>
            </div>
            <div>
              <strong className="text-[#b9ccb2] block mb-1">Performance / Metric</strong>
              <p className="text-[#e5e2e1]">{study.accuracy}</p>
            </div>
            <div>
              <strong className="text-[#b9ccb2] block mb-1">Core Features</strong>
              <ul className="list-disc pl-4 space-y-1 text-xs">
                {study.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[#1c1b1b]/50 p-4 border border-[#3b4b37]/60">
            <strong className="text-[#ffb4ab] block mb-1">Challenges Solved</strong>
            <p className="text-[#e5e2e1] leading-relaxed">{study.challenges}</p>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={study.github}
              target="_blank"
              rel="noreferrer"
              className="border border-[#00e639] text-[#00e639] px-4 py-2 hover:bg-[#00e639]/10 transition-colors uppercase font-bold text-xs"
            >
              [ GitHub Repo ]
            </a>
            {study.demo && (
              <a
                href={study.demo}
                target="_blank"
                rel="noreferrer"
                className="bg-[#00e639] text-[#131313] px-4 py-2 font-bold hover:bg-[#ebffe2] transition-colors uppercase text-xs"
              >
                [ Live Demo / Repo ]
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
