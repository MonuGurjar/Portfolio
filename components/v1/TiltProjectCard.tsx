"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { Project, ProjectItem } from "@/types";
import { ArrowUpRight, GitBranch, Layers, Sparkles } from "lucide-react";

interface TiltProjectCardProps {
  project: Project;
  index: number;
  onInspectCaseStudy: (caseStudyId: string, project: Project) => void;
}

export default function TiltProjectCard({
  project,
  index,
  onInspectCaseStudy,
}: TiltProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [7, -7]);
  const rotateY = useTransform(smoothX, [0, 1], [-7, 7]);
  const spotlightX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const spotlightY = useTransform(smoothY, [0, 1], ["0%", "100%"]);
  const spotlightBackground = useMotionTemplate`radial-gradient(420px circle at ${spotlightX} ${spotlightY}, rgba(0, 230, 57, 0.16), rgba(125, 244, 255, 0.06) 45%, transparent 75%)`;

  const hasItems = Boolean(project.items && project.items.length > 0);
  const activeItem: ProjectItem | null = hasItems
    ? project.items![activeItemIndex] ?? project.items![0]
    : null;

  const displayTitle = activeItem ? activeItem.title : project.title;
  const displayTagline = activeItem ? activeItem.tagline : project.tagline;
  const displayCategory = activeItem ? activeItem.category : project.category;
  const displayTags = activeItem ? activeItem.tags : project.tags;
  const displayGithub = activeItem ? activeItem.githubUrl : project.githubUrl;
  const displayDemo = activeItem ? activeItem.demoUrl : project.demoUrl;
  const displayCaseStudyId = activeItem
    ? activeItem.caseStudyId
    : project.caseStudyId;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 14, scale: 0.92 }}
      transition={{
        type: "spring",
        stiffness: 210,
        damping: 24,
        delay: (index % 3) * 0.05,
      }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative h-full flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/75 backdrop-blur-xl p-6 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.45)] group"
      >
        {/* Dynamic cursor spotlight */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: spotlightBackground,
          }}
        />

        {/* Top Header */}
        <div className="relative z-10 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#00e639]/15 border border-[#00e639]/30 text-[#00e639]">
                <Layers className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-white">
                  {project.name}
                </h3>
                <p className="text-[11px] font-mono text-zinc-400">
                  {displayCategory}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00e639]/35 bg-[#00e639]/10 px-2.5 py-0.5 text-[10px] font-mono font-medium text-[#00e639]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00e639] animate-pulse" />
              {project.status}
            </span>
          </div>

          {/* Sub-module shared-layout tabs */}
          {hasItems && project.items && (
            <div className="flex flex-wrap gap-1.5 rounded-xl bg-black/40 p-1.5 border border-white/5">
              {project.items.map((item, idx) => {
                const isActive = idx === activeItemIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveItemIndex(idx)}
                    className={`relative px-3 py-1 text-xs font-mono rounded-lg transition-colors cursor-pointer ${
                      isActive
                        ? "text-black font-semibold"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={`v1-tab-${project.id}`}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00e639] to-[#7df4ff]"
                      />
                    )}
                    <span className="relative z-10">{item.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Animated Module Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem ? activeItem.id : project.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3"
            >
              <h4 className="text-sm font-medium text-[#7df4ff] leading-snug">
                {displayTitle}
              </h4>
              <p className="text-sm text-zinc-300 leading-relaxed line-clamp-3">
                {displayTagline}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {displayTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-mono text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Actions */}
        <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={displayGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-mono text-zinc-200 hover:border-white/30 hover:bg-white/10 transition-colors"
            >
              <GitBranch className="w-3.5 h-3.5" />
              Source
            </motion.a>

            {displayDemo && (
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={displayDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-[#7df4ff]/30 bg-[#7df4ff]/10 px-3 py-1.5 text-xs font-mono text-[#7df4ff] hover:bg-[#7df4ff]/20 transition-colors"
              >
                Live
                <ArrowUpRight className="w-3.5 h-3.5" />
              </motion.a>
            )}
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onInspectCaseStudy(displayCaseStudyId, project)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#00e639] px-3.5 py-1.5 text-xs font-mono font-semibold text-black shadow-[0_0_20px_rgba(0,230,57,0.3)] hover:shadow-[0_0_28px_rgba(0,230,57,0.55)] transition-shadow cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Case Study
          </motion.button>
        </div>
      </motion.article>
    </motion.div>
  );
}
