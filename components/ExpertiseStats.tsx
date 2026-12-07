"use client";

import { useEffect, useState, useRef } from "react";

interface CounterItem {
  label: string;
  target: number;
  suffix?: string;
  colorClass: string;
}

const STATS: CounterItem[] = [
  { label: "PYTHON / AI & ML", target: 95, suffix: "%", colorClass: "text-[#00e639] border-l border-[#00e639]" },
  { label: "SYSTEMS SHIPPED", target: 6, suffix: "+", colorClass: "text-[#7df4ff] border-l border-[#7df4ff]" },
  { label: "LINUX / SYSFS / V4L2", target: 92, suffix: "%", colorClass: "text-[#e5e2e1] border-l border-[#3b4b37]" },
  { label: "RUST & NATIVE APPS", target: 85, suffix: "%", colorClass: "text-[#00e639] border-l border-[#00e639]" },
  { label: "KOTLIN / ANDROID", target: 85, suffix: "%", colorClass: "text-[#7df4ff] border-l border-[#7df4ff]" },
  { label: "TYPESCRIPT / NEXT.JS", target: 90, suffix: "%", colorClass: "text-[#e5e2e1] border-l border-[#3b4b37]" },
];

export default function ExpertiseStats() {
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));
  const containerRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 1200;
          const start = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            setCounts(STATS.map((s) => Math.floor(progress * s.target)));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="window-container flex flex-col bg-[#0e0e0e]">
      <div className="flex justify-between items-center border-b border-[#3b4b37] px-2 py-1 bg-[#1c1b1b]/50">
        <span className="font-mono text-xs text-[#b9ccb2]">EXPERTISE_STATS.SH</span>
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
        </div>
      </div>
      <div className="p-6 font-mono text-xs grid grid-cols-1 sm:grid-cols-2 gap-6">
        {STATS.map((stat, idx) => (
          <div key={idx} className={`flex flex-col pl-3 ${stat.colorClass}`}>
            <span className="text-[#b9ccb2] text-[10px] mb-1">{stat.label}</span>
            <span className="text-2xl sm:text-3xl font-mono font-bold">
              {counts[idx]}
              {stat.suffix}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
