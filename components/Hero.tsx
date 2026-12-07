"use client";

import Image from "next/image";
import { PROFILE_INFO } from "@/data/portfolioData";

export default function Hero() {
  return (
    <section className="window-container p-1 flex flex-col md:flex-row items-center gap-12 mt-6 relative overflow-hidden group">
      <div className="w-full flex justify-between items-center border-b border-[#3b4b37] px-2 py-1 bg-[#1c1b1b]/50 absolute top-0 left-0">
        <span className="font-mono text-xs text-[#b9ccb2] uppercase tracking-widest">
          DIR /ETC/PROFILE — ARCH / GARUDA LINUX
        </span>
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center p-6 pt-12 gap-8 w-full">
        {/* Avatar with Normal & Hover DP */}
        <div className="relative w-48 h-48 md:w-64 md:h-64 flex-shrink-0 border-2 border-[#00e639] p-1 shadow-[0_0_20px_rgba(0,230,57,0.3)] bg-[#353534] group/avatar">
          <Image
            src="/normal-dp.png"
            alt={PROFILE_INFO.realName}
            fill
            sizes="(max-width: 768px) 192px, 256px"
            className="p-1 object-cover filter grayscale transition-all duration-700 ease-in-out opacity-100 group-hover/avatar:opacity-0"
            priority
          />
          <Image
            src="/hover-dp.png"
            alt={`${PROFILE_INFO.realName} Hologram`}
            fill
            sizes="(max-width: 768px) 192px, 256px"
            className="p-1 object-cover transition-all duration-700 ease-in-out opacity-0 group-hover/avatar:opacity-100"
            priority
          />
          <div className="absolute inset-0 bg-[#00e639]/20 pointer-events-none mix-blend-overlay"></div>
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none border border-[#00e639]/30 animate-pulse"></div>
        </div>

        <div className="flex flex-col justify-center gap-2 flex-grow z-10">
          <h1 className="font-mono text-2xl sm:text-3xl md:text-5xl font-bold text-[#00e639] blinking-cursor glitch motion-fade-up">
            SYSTEM@UNKNOWN_KERNEL:~$ SOFTWARE_ENGINEER
          </h1>

          <div
            className="font-mono text-sm text-[#b9ccb2] flex flex-col gap-1 mt-2 motion-fade-up"
            style={{ animationDelay: "50ms" }}
          >
            <span className="text-[#7df4ff]">&gt; Autonomous AI • Cross-Platform Ecosystems • Linux Systems</span>
            <span>&gt; Linux &amp; Hardware Builder (Kernel sysfs • V4L2 • EC / WMI)</span>
            <span>&gt; Multi-Client Architect (Next.js • Native Kotlin Android • Rust)</span>
            <span className="text-[#84967e]">&gt; Philosophy: Build → Break → Understand Internals → Optimize → Ship</span>
          </div>

          <div
            className="mt-4 grid grid-cols-2 sm:flex sm:flex-wrap gap-2 w-full motion-fade-up"
            style={{ animationDelay: "100ms" }}
          >
            <a
              href="#contact-panel"
              className="bg-[#00e639] text-[#131313] font-mono text-sm px-4 py-2 hover:bg-[#ebffe2] motion-press glitch font-bold uppercase text-center"
            >
              [ Contact ]
            </a>
            <a
              href={PROFILE_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#00e639] text-[#00e639] font-mono text-sm px-4 py-2 hover:bg-[#00e639]/10 motion-press uppercase text-center"
            >
              GitHub
            </a>
            <a
              href="#projects-panel"
              className="border border-[#7df4ff] text-[#7df4ff] font-mono text-sm px-4 py-2 hover:bg-[#7df4ff]/10 motion-press uppercase text-center"
            >
              [ Projects ]
            </a>
            <a
              href={PROFILE_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#3b4b37] text-[#b9ccb2] font-mono text-sm px-4 py-2 hover:bg-[#353534] motion-press uppercase text-center"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
