"use client";

import { PROFILE_INFO } from "@/data/portfolioData";

interface FooterProps {
  onOpenCommandPalette: () => void;
}

export default function Footer({ onOpenCommandPalette }: FooterProps) {
  return (
    <footer className="w-full border-t border-[#3b4b37] bg-[#0e0e0e] relative z-10 mt-12">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 py-6 w-full max-w-[1440px] mx-auto gap-4">
        <div className="font-mono text-xs text-[#b9ccb2]">
          SYSTEM@UNKNOWN_KERNEL:~$ ALL RIGHTS RESERVED 2026 | KERNEL V6.8
        </div>
        <div className="flex flex-wrap justify-center items-center gap-6 font-mono text-xs">
          <div className="hidden md:flex items-center border-r border-[#3b4b37] pr-6">
            <span
              className="text-[#7df4ff] cursor-pointer hover:underline"
              onClick={onOpenCommandPalette}
            >
              CMD_PALETTE (CTRL+K)
            </span>
          </div>
          <a
            className="text-[#b9ccb2] hover:text-[#00e639] hover:translate-x-1 transition-all"
            href={PROFILE_INFO.github}
            target="_blank"
            rel="noreferrer"
          >
            [GH: MonuGurjar]
          </a>
          <a
            className="text-[#b9ccb2] hover:text-[#7df4ff] hover:translate-x-1 transition-all"
            href={PROFILE_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            [LinkedIn]
          </a>
        </div>
      </div>
    </footer>
  );
}
