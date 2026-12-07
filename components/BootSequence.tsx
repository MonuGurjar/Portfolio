"use client";

import { useEffect, useState } from "react";

export default function BootSequence() {
  const [lines, setLines] = useState<string[]>([]);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("kernel_booted")) {
      setVisible(false);
      return;
    }

    const bootLines = [
      "Initializing UNKNOWN_KERNEL_OS...",
      "Checking Linux Kernel & sysfs interfaces... OK",
      "Loading GitHub repository daemon (MonuGurjar)... OK",
      "Initializing CoreX multi-platform messaging mesh... OK",
      "Connecting VoidCore OpenSearch BM25 & Crawler... OK",
      "Mounting AcerX Rust daemon (void-controld) & sysfs... OK",
      "Starting VOID Local Linux AI Assistant... OK",
      "Synchronizing MedRussia & PlacementAI clusters... OK",
      "Systems Operational. Welcome to Unknown Kernel.",
    ];

    let current = 0;
    const interval = setInterval(() => {
      if (current < bootLines.length) {
        setLines((prev) => [...prev, bootLines[current]]);
        current++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setVisible(false);
          sessionStorage.setItem("kernel_booted", "true");
        }, 600);
      }
    }, 200);

    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 bg-[#0D0D0D] z-[10000] flex flex-col p-8 font-mono text-xs md:text-sm text-[#00e639] transition-opacity duration-500 overflow-hidden">
      <div className="flex flex-col gap-2 whitespace-pre-wrap max-w-2xl">
        {lines.map((l, i) => (
          <div key={i} className="animate-fadeIn">
            &gt; {l}
          </div>
        ))}
      </div>
    </div>
  );
}
