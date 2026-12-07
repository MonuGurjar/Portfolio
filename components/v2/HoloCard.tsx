"use client";

import React, { useState, useRef } from "react";
import { Project, ProjectItem } from "@/types";
import ScrambleText from "./ScrambleText";
import { ArrowUpRight, GitBranch, Terminal } from "lucide-react";

interface HoloCardProps {
  project: Project;
  index: number;
  onInspectCaseStudy: (caseStudyId: string, project: Project) => void;
}

export default function HoloCard({
  project,
  index,
  onInspectCaseStudy,
}: HoloCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const hasItems = Boolean(project.items && project.items.length > 0);
  const activeItem: ProjectItem | null = hasItems
    ? project.items![activeIdx] ?? project.items![0]
    : null;

  const title = activeItem ? activeItem.title : project.title;
  const tagline = activeItem ? activeItem.tagline : project.tagline;
  const category = activeItem ? activeItem.category : project.category;
  const tags = activeItem ? activeItem.tags : project.tags;
  const github = activeItem ? activeItem.githubUrl : project.githubUrl;
  const demo = activeItem ? activeItem.demoUrl : project.demoUrl;
  const caseStudyId = activeItem ? activeItem.caseStudyId : project.caseStudyId;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group rounded-none border border-[#00e639]/25 bg-[#070b0a]/85 backdrop-blur-md p-5 flex flex-col justify-between transition-all duration-300 hover:border-[#00e639]/80 hover:shadow-[0_0_30px_rgba(0,230,57,0.18)] overflow-hidden"
    >
      {/* Holographic Spotlight Border Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}% ${coords.y}%, rgba(0, 230, 57, 0.16), rgba(125, 244, 255, 0.08) 40%, transparent 75%)`,
        }}
      />

      {/* Corner Reticle Brackets */}
      <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00e639] transition-all duration-300 group-hover:w-5 group-hover:h-5" />
      <span className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#7df4ff] transition-all duration-300 group-hover:w-5 group-hover:h-5" />
      <span className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#7df4ff] transition-all duration-300 group-hover:w-5 group-hover:h-5" />
      <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00e639] transition-all duration-300 group-hover:w-5 group-hover:h-5" />

      <div className="relative z-10 space-y-4">
        {/* Top Node ID + Status */}
        <div className="flex items-start justify-between gap-2 border-b border-[#00e639]/20 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-[#7df4ff]">
                NODE_0{index + 1}
              </span>
              <span className="text-[10px] font-mono text-zinc-500">::</span>
              <span className="text-[10px] font-mono text-zinc-400">
                {category}
              </span>
            </div>
            <h3 className="text-lg font-mono font-bold text-[#00e639] tracking-tight mt-0.5 group-hover:glitch">
              {project.name}
            </h3>
          </div>

          <span className="inline-flex items-center gap-1.5 border border-[#00e639]/50 bg-[#00e639]/10 px-2 py-0.5 text-[10px] font-mono text-[#00e639]">
            <span className="w-1.5 h-1.5 bg-[#00e639] animate-ping" />
            {project.status}
          </span>
        </div>

        {/* Sub-module Cyberdeck Tabs */}
        {hasItems && project.items && (
          <div className="flex flex-wrap gap-1.5">
            {project.items.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`px-2.5 py-1 text-[11px] font-mono border transition-all cursor-pointer ${
                    active
                      ? "border-[#00e639] bg-[#00e639]/20 text-[#00e639] shadow-[0_0_12px_rgba(0,230,57,0.3)]"
                      : "border-white/10 bg-black/40 text-zinc-400 hover:border-[#7df4ff]/50 hover:text-[#7df4ff]"
                  }`}
                >
                  [{item.tabLabel}]
                </button>
              );
            })}
          </div>
        )}

        {/* Scramble-Revealed Title & Tagline */}
        <div
          key={activeItem ? activeItem.id : project.id}
          className="space-y-3 motion-module-swap"
        >
          <div className="space-y-2.5 min-h-[120px]">
            <h4 className="text-xs font-mono text-[#7df4ff] leading-snug">
              <ScrambleText
                text={title}
                triggerKey={activeItem ? activeItem.id : project.id}
                speedMs={18}
              />
            </h4>
            <p className="text-xs font-mono text-zinc-300 leading-relaxed line-clamp-3">
              {tagline}
            </p>
          </div>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="border border-[#7df4ff]/20 bg-[#7df4ff]/5 px-2 py-0.5 text-[10px] font-mono text-[#7df4ff]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Actions Footer */}
      <div className="relative z-10 mt-5 pt-3 border-t border-[#00e639]/20 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-white/15 bg-black/50 px-2.5 py-1 text-[11px] font-mono text-zinc-200 hover:border-[#00e639] hover:text-[#00e639] transition-colors"
          >
            <GitBranch className="w-3.5 h-3.5" />
            SRC
          </a>
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border border-[#7df4ff]/40 bg-[#7df4ff]/10 px-2.5 py-1 text-[11px] font-mono text-[#7df4ff] hover:bg-[#7df4ff]/20 transition-colors"
            >
              LIVE
              <ArrowUpRight className="w-3 h-3" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => onInspectCaseStudy(caseStudyId, project)}
          className="inline-flex items-center gap-1.5 border border-[#00e639] bg-[#00e639]/15 px-3 py-1 text-[11px] font-mono font-bold text-[#00e639] hover:bg-[#00e639] hover:text-black transition-all cursor-pointer"
        >
          <Terminal className="w-3.5 h-3.5" />
          DECRYPT_SPEC
        </button>
      </div>
    </div>
  );
}
