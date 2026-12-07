"use client";

import { useState } from "react";
import { PRODUCTION_ENDPOINTS, WORKSTATION_SPECS } from "@/data/portfolioData";

export default function AiModelsState() {
  const [activeTab, setActiveTab] = useState<"services" | "workstation">("services");

  return (
    <div className="window-container flex flex-col">
      {/* Window Header with View Tabs */}
      <div className="flex justify-between items-center border-b border-[#3b4b37] px-3 py-1.5 bg-[#1c1b1b]/50">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00e639] animate-pulse"></span>
          <span className="font-mono text-xs text-[#00e639] font-bold">
            {activeTab === "services" ? "PRODUCTION_SERVICES.SYS" : "HOST_WORKSTATION_SPECS.LOG"}
          </span>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 font-mono text-[10px]">
          <button
            onClick={() => setActiveTab("services")}
            className={`px-2 py-0.5 rounded-xs transition-colors cursor-pointer ${
              activeTab === "services"
                ? "bg-[#00e639]/20 text-[#00e639] border border-[#00e639]/40 font-bold"
                : "text-[#84967e] hover:text-[#e5e2e1] border border-transparent"
            }`}
          >
            LIVE SERVICES
          </button>
          <span className="text-[#3b4b37]">|</span>
          <button
            onClick={() => setActiveTab("workstation")}
            className={`px-2 py-0.5 rounded-xs transition-colors cursor-pointer ${
              activeTab === "workstation"
                ? "bg-[#7df4ff]/20 text-[#7df4ff] border border-[#7df4ff]/40 font-bold"
                : "text-[#84967e] hover:text-[#e5e2e1] border border-transparent"
            }`}
          >
            HOST SPECS
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5 font-mono text-xs flex flex-col gap-3 min-h-[290px] justify-between">
        {activeTab === "services" ? (
          <div className="flex flex-col gap-3">
            {PRODUCTION_ENDPOINTS.map((endpoint, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#3b4b37]/40 pb-2.5 last:border-b-0 gap-2"
              >
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00e639]"></span>
                    <a
                      href={endpoint.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#00e639] hover:underline font-bold text-sm tracking-wide flex items-center gap-1"
                    >
                      <span>{endpoint.domain}</span>
                      <span className="text-[10px] text-[#84967e]">↗</span>
                    </a>
                    <span className="text-[11px] text-[#7df4ff] font-semibold">
                      // {endpoint.name}
                    </span>
                  </div>
                  <span className="text-xs text-[#b9ccb2] pl-3.5 leading-snug">
                    {endpoint.description}
                  </span>
                  <div className="flex flex-wrap gap-1.5 pl-3.5 mt-1">
                    {endpoint.stack.map((tech: string, tIdx: number) => (
                      <span
                        key={tIdx}
                        className="text-[10px] text-[#84967e] bg-[#0e0e0e] border border-[#3b4b37]/50 px-1.5 py-0.2 rounded-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <a
                    href={endpoint.url}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-[#00e639]/40 bg-[#00e639]/10 text-[#00e639] hover:bg-[#00e639] hover:text-[#131313] px-2.5 py-1 text-[11px] font-bold rounded-xs transition-colors"
                  >
                    VISIT ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {WORKSTATION_SPECS.map((spec, idx) => (
              <div
                key={idx}
                className="flex justify-between items-start border-b border-[#3b4b37]/40 pb-2 last:border-b-0 gap-4"
              >
                <div className="flex flex-col">
                  <span className="text-[#84967e] text-[11px] uppercase tracking-wider">
                    {spec.label}
                  </span>
                  <span className={`font-bold text-sm ${spec.color || "text-[#e5e2e1]"}`}>
                    {spec.value}
                  </span>
                  <span className="text-[11px] text-[#b9ccb2]">{spec.detail}</span>
                </div>
                <span className="text-[10px] font-mono text-[#00e639] bg-[#00e639]/10 border border-[#00e639]/30 px-1.5 py-0.5 rounded-xs shrink-0 mt-1">
                  VERIFIED
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Footer Note */}
        <div className="pt-2 border-t border-[#3b4b37]/30 flex justify-between items-center text-[10px] text-[#84967e]">
          <span>NETWORK: VOIDCORE.ME EDGE MESH</span>
          <span>UPTIME: 99.9% VERIFIED</span>
        </div>
      </div>
    </div>
  );
}
