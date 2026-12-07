"use client";

import Link from "next/link";

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onScrollToTerminal: () => void;
}

export default function Navbar({ onOpenCommandPalette, onScrollToTerminal }: NavbarProps) {
  return (
    <nav className="bg-[#131313]/80 backdrop-blur-xl fixed top-0 left-0 w-full z-50 border-b border-[#3b4b37] shadow-[0_0_15px_rgba(0,230,57,0.2)]">
      <div className="flex justify-between items-center px-6 py-1 h-16 w-full max-w-[1440px] mx-auto">
        <div
          className="font-mono text-xl md:text-2xl font-bold text-[#00e639] tracking-tighter cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          UNKNOWN_KERNEL_ROOT
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/recruiter"
            title="Switch to Recruiter Mode"
            className="hidden md:flex items-center gap-2 border border-[#3b4b37] px-3 py-1 hover:bg-[#e5e2e1] hover:text-[#131313] transition-colors text-xs font-mono mr-4"
          >
            <span className="material-symbols-outlined text-[16px]">article</span>
            RECRUITER_MODE
          </Link>
          <button
            title="Terminal"
            onClick={onScrollToTerminal}
            className="text-[#b9ccb2] hover:bg-[#353534] hover:text-[#00e639] transition-all p-2 rounded cursor-pointer"
          >
            <span className="material-symbols-outlined">terminal</span>
          </button>
          <button
            title="Command Palette (Ctrl+K)"
            onClick={onOpenCommandPalette}
            className="text-[#b9ccb2] hover:bg-[#353534] hover:text-[#00e639] transition-all p-2 rounded cursor-pointer"
          >
            <span className="material-symbols-outlined">search</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
