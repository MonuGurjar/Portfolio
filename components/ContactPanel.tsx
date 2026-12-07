"use client";

import Link from "next/link";
import { PROFILE_INFO } from "@/data/portfolioData";

export default function ContactPanel() {
  return (
    <section id="contact-panel" className="window-container flex flex-col">
      <div className="flex justify-between items-center border-b border-[#3b4b37] px-2 py-1 bg-[#1c1b1b]/50">
        <span className="font-mono text-xs text-[#b9ccb2]">
          CONTACT_DAEMON --OPEN // REACH OUT
        </span>
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
        </div>
      </div>
      <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 font-mono text-xs">
        <div className="flex flex-col gap-2">
          <span className="text-[#00e639] text-base md:text-lg font-bold">
            &gt; Unknown Kernel (Monu Gurjar)
          </span>
          <p className="text-[#b9ccb2] text-xs max-w-xl leading-relaxed">
            Building systems. Controlling hardware. Automating workflows. Learning constantly. Shipping relentlessly.
            Open for high-impact software engineering, systems architecture, and autonomous AI roles.
          </p>
          <div className="flex flex-wrap gap-4 mt-2 text-[11px]">
            <span className="text-[#7df4ff]">
              Status: <strong className="text-[#00e639]">Building &amp; Shipping</strong>
            </span>
            <span className="text-[#3b4b37]">|</span>
            <span className="text-[#e5e2e1]">
              Env: <strong>Linux (Arch / Garuda)</strong>
            </span>
            <span className="text-[#3b4b37]">|</span>
            <span className="text-[#e5e2e1]">
              Focus: <strong>Autonomous AI • Systems • Native</strong>
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={PROFILE_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="border border-[#00e639] text-[#00e639] px-4 py-2 hover:bg-[#00e639]/10 transition-colors uppercase font-bold"
          >
            [ GitHub ]
          </a>
          <a
            href={PROFILE_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            className="border border-[#7df4ff] text-[#7df4ff] px-4 py-2 hover:bg-[#7df4ff]/10 transition-colors uppercase font-bold"
          >
            [ LinkedIn ]
          </a>
          <Link
            href="/recruiter"
            className="border border-[#7df4ff] text-[#7df4ff] px-4 py-2 hover:bg-[#7df4ff]/10 transition-colors uppercase"
          >
            [ Recruiter View ]
          </Link>
        </div>
      </div>
    </section>
  );
}
