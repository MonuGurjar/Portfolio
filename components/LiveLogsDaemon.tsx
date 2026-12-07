"use client";

import { useEffect, useState, useRef } from "react";
import { LOG_MESSAGES } from "@/data/portfolioData";

export default function LiveLogsDaemon() {
  const [logs, setLogs] = useState<Array<{ time: string; msg: string }>>([
    { time: "00:00:01", msg: "CoreX Socket.IO & Redis cluster online." },
    { time: "00:00:02", msg: "VoidCore OpenSearch BM25 & Crawler active." },
    { time: "00:00:03", msg: "AcerX void-controld Rust daemon polling sysfs." },
  ]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const addLog = () => {
      const msg = LOG_MESSAGES[Math.floor(Math.random() * LOG_MESSAGES.length)];
      const time = new Date().toISOString().split("T")[1].substring(0, 8);

      setLogs((prev) => {
        const next = [...prev, { time, msg }];
        return next.length > 35 ? next.slice(next.length - 35) : next;
      });

      timeoutId = setTimeout(addLog, Math.random() * 2500 + 1500);
    };

    let timeoutId = setTimeout(addLog, 2000);

    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <section className="window-container flex flex-col h-64">
      <div className="flex justify-between items-center border-b border-[#3b4b37] px-2 py-1 bg-[#1c1b1b]/50">
        <span className="font-mono text-xs text-[#b9ccb2]">SYSLOG_DAEMON --TAIL</span>
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
        </div>
      </div>
      <div
        ref={containerRef}
        className="p-4 font-mono text-xs text-[#b9ccb2] flex-grow overflow-y-auto terminal-scroll flex flex-col gap-1 select-text"
      >
        {logs.map((log, idx) => (
          <div key={`${log.time}-${idx}`} className="leading-relaxed motion-fade-up">
            <span className="text-[#3b4b37]">[{log.time}]</span>{" "}
            <span className="text-[#e5e2e1]">{log.msg}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
