"use client";

import { useState } from "react";
import { PROJECTS } from "@/data/portfolioData";
import type { Project, ProjectItem } from "@/types";

interface ProjectRepositoryProps {
  onOpenCaseStudy: (id: string) => void;
}

function EcosystemCard({
  project,
  onOpenCaseStudy,
}: {
  project: Project;
  onOpenCaseStudy: (id: string) => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const items = project.items;
  const hasCarousel = Boolean(items && items.length > 0);
  const currentItem = hasCarousel && items ? items[currentIndex] : (project as unknown as ProjectItem);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!items) return;
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!items) return;
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const handleSelectTab = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    setCurrentIndex(index);
  };

  return (
    <div className="border border-[#3b4b37] p-5 flex flex-col justify-between bg-[#1c1b1b]/35 transition-all hover:border-[#00e639] hover:shadow-[0_0_15px_rgba(0,230,57,0.12)] group relative overflow-hidden rounded-xs min-h-[340px]">
      {/* Top Header */}
      <div>
        <div className="flex justify-between items-center z-10 relative gap-2 border-b border-[#3b4b37]/50 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e639] animate-pulse"></span>
            <h4 className="font-mono text-sm md:text-base text-[#00e639] font-bold uppercase tracking-wider">
              {project.name}
            </h4>
          </div>

          <div className="flex items-center gap-2">
            {hasCarousel && items && (
              <span className="font-mono text-[11px] text-[#7df4ff] bg-[#7df4ff]/10 px-2 py-0.5 border border-[#7df4ff]/30">
                MODULE {currentIndex + 1} / {items.length}
              </span>
            )}
            <span
              className={`text-[10px] font-mono px-1.5 py-0.5 rounded-xs font-semibold ${
                currentItem.status === "ACTIVE"
                  ? "bg-[#00e639]/10 text-[#00e639] border border-[#00e639]/30"
                  : currentItem.status === "EXPERIMENTAL"
                  ? "bg-[#ffb2b8]/10 text-[#ffb2b8] border border-[#ffb2b8]/30"
                  : "bg-[#7df4ff]/10 text-[#7df4ff] border border-[#7df4ff]/30"
              }`}
            >
              {currentItem.status}
            </span>
          </div>
        </div>

        {/* Carousel Tabs / Selector */}
        {hasCarousel && items && (
          <div className="flex items-center justify-between gap-1.5 mt-3 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={(e) => handleSelectTab(e, idx)}
                  className={`font-mono text-[11px] px-2.5 py-1 uppercase rounded-xs transition-all cursor-pointer ${
                    currentIndex === idx
                      ? "bg-[#00e639]/15 text-[#00e639] border border-[#00e639] font-bold shadow-[0_0_8px_rgba(0,230,57,0.2)]"
                      : "text-[#84967e] hover:text-[#e5e2e1] border border-[#3b4b37]/70 hover:border-[#84967e]"
                  }`}
                >
                  {item.tabLabel}
                </button>
              ))}
            </div>

            {/* Carousel Arrow Controls */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={handlePrev}
                aria-label="Previous module"
                className="w-6 h-6 flex items-center justify-center font-mono text-xs border border-[#3b4b37] text-[#b9ccb2] hover:text-[#00e639] hover:border-[#00e639] transition-colors cursor-pointer rounded-xs"
              >
                &lt;
              </button>
              <button
                onClick={handleNext}
                aria-label="Next module"
                className="w-6 h-6 flex items-center justify-center font-mono text-xs border border-[#3b4b37] text-[#b9ccb2] hover:text-[#00e639] hover:border-[#00e639] transition-colors cursor-pointer rounded-xs"
              >
                &gt;
              </button>
            </div>
          </div>
        )}

        {/* Slide Content */}
        <div className="mt-4 transition-all duration-300">
          <h5 className="font-mono text-base md:text-lg text-[#7df4ff] font-bold group-hover:glitch flex items-center gap-2">
            <span>&gt; {currentItem.name}</span>
          </h5>

          <p className="text-xs text-[#b9ccb2] font-mono leading-relaxed mt-2 min-h-[44px]">
            {currentItem.tagline}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {currentItem.tags.map((tag, tIdx) => (
              <span
                key={tIdx}
                className="text-[10px] font-mono px-2 py-0.5 bg-[#0e0e0e]/80 text-[#84967e] border border-[#3b4b37]/50 rounded-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer: Category & Action Links */}
      <div className="flex flex-wrap justify-between items-center mt-6 pt-3 border-t border-[#3b4b37]/40 z-10 relative gap-2">
        <span className="font-mono text-xs text-[#00e639]">
          {currentItem.category}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          {currentItem.githubUrl && (
            <a
              href={currentItem.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="font-mono text-[11px] text-[#b9ccb2] hover:text-[#00e639] border border-[#3b4b37] px-2 py-1 hover:border-[#00e639] transition-colors rounded-xs flex items-center gap-1"
            >
              <span>GitHub</span>
              <span className="text-[9px]">↗</span>
            </a>
          )}

          {currentItem.demoUrl && currentItem.demoUrl !== currentItem.githubUrl && (
            <a
              href={currentItem.demoUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="font-mono text-[11px] text-[#7df4ff] hover:text-[#00e639] border border-[#3b4b37] px-2 py-1 hover:border-[#7df4ff] transition-colors rounded-xs flex items-center gap-1"
            >
              <span>{currentItem.tabLabel === "android" || currentItem.demoUrl.includes("t.me/") ? "APK" : "Live Demo"}</span>
              <span className="text-[9px]">↗</span>
            </a>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenCaseStudy(currentItem.caseStudyId);
            }}
            className="font-mono text-[11px] text-[#b9ccb2] border border-[#3b4b37] px-2.5 py-1 group-hover:bg-[#00e639] group-hover:text-[#131313] group-hover:border-[#00e639] transition-colors font-bold uppercase cursor-pointer rounded-xs"
          >
            [ Case Study ]
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProjectRepository({ onOpenCaseStudy }: ProjectRepositoryProps) {
  return (
    <section id="projects-panel" className="window-container flex flex-col">
      <div className="flex justify-between items-center border-b border-[#3b4b37] px-2 py-1 bg-[#1c1b1b]/50">
        <span className="font-mono text-xs text-[#b9ccb2]">
          PROJECT_REPOSITORY.LOG // 4 ECOSYSTEMS • 11 INTEGRATED MODULES
        </span>
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 auto-rows-fr">
          {PROJECTS.map((project) => (
            <EcosystemCard
              key={project.id}
              project={project}
              onOpenCaseStudy={onOpenCaseStudy}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
