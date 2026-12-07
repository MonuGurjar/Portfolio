"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCaseStudy: (id: string) => void;
  onScrollToTerminal: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onOpenCaseStudy,
  onScrollToTerminal,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const commands = [
    { title: "> CoreX: Web Client (React 18 & Liquid Glass UI)", action: () => onOpenCaseStudy("corex-web") },
    { title: "> CoreX: Android Client (Native Kotlin)", action: () => onOpenCaseStudy("corex-android") },
    { title: "> CoreX: Linux Client (C / GTK+ 3.0 / WebKitGTK)", action: () => onOpenCaseStudy("corex-linux") },
    { title: "> CoreX: Windows Client & CoreX-Server (Socket.IO / Drizzle)", action: () => onOpenCaseStudy("corex-windows") },
    { title: "> search-engine (VoidCore): OpenSearch Okapi BM25 Search", action: () => onOpenCaseStudy("void-search") },
    { title: "> VOID Crawler: Indexing Console & Gemini Flash Enricher", action: () => onOpenCaseStudy("crawler") },
    { title: "> AcerX-Nitro-Sense: Linux Hardware Suite (Rust / Tauri v2)", action: () => onOpenCaseStudy("acerx") },
    { title: "> VOID Linux AI Assistant: Autonomous Local-First Bash Agent", action: () => onOpenCaseStudy("void-assistant") },
    { title: "> MedRussia: Web Portal (React 19 & Supabase)", action: () => onOpenCaseStudy("medrussia-web") },
    { title: "> MedRussia: Android App (Kotlin & Jetpack Compose)", action: () => onOpenCaseStudy("medrussia-android") },
    { title: "> PlacementAI: Web Platform (Next.js 16 & Gemini 2.5 ATS)", action: () => onOpenCaseStudy("placementai-web") },
    { title: "> PlacementAI: Android App (Kotlin & SpeechRecognizer)", action: () => onOpenCaseStudy("placementai-android") },
    { title: "> Navigate: Featured Projects", action: () => document.getElementById("projects-panel")?.scrollIntoView({ behavior: "smooth" }) },
    { title: "> Navigate: Architecture Flow", action: () => document.getElementById("architecture-panel")?.scrollIntoView({ behavior: "smooth" }) },
    { title: "> Navigate: Interactive Terminal", action: onScrollToTerminal },
    { title: "> Navigate: GitHub Profile", action: () => window.open("https://github.com/MonuGurjar", "_blank") },
    { title: "> Mode: Recruiter View", action: () => router.push("/recruiter") },
  ];

  const filtered = commands.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-[#0D0D0D]/80 z-[300] flex justify-center items-start pt-24 overlay-blur"
      onClick={onClose}
    >
      <div
        className="window-container w-full max-w-2xl flex flex-col shadow-[0_0_50px_rgba(0,230,57,0.15)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center p-4 border-b border-[#3b4b37] bg-[#1c1b1b]">
          <span className="material-symbols-outlined text-[#00e639] mr-3">search</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-[#e5e2e1] font-mono text-base md:text-lg flex-grow focus:ring-0 p-0 placeholder-[#84967e]"
            placeholder="Search commands, projects, systems..."
            autoComplete="off"
          />
          <span className="font-mono text-[#84967e] border border-[#3b4b37] px-1.5 py-0.5 rounded text-xs ml-2">
            ESC
          </span>
        </div>

        <div className="max-h-80 overflow-y-auto terminal-scroll font-mono p-2 flex flex-col gap-1 text-xs">
          {filtered.length === 0 ? (
            <div className="p-3 text-[#84967e]">No commands found matching &quot;{query}&quot;.</div>
          ) : (
            filtered.map((item, idx) => (
              <div
                key={idx}
                onClick={() => {
                  item.action();
                  onClose();
                }}
                className={`p-2.5 cursor-pointer transition-colors rounded-xs ${
                  idx === 0
                    ? "bg-[#00e639]/10 text-[#00e639]"
                    : "text-[#e5e2e1] hover:bg-[#353534]/50 hover:text-[#00e639]"
                }`}
              >
                {item.title}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
