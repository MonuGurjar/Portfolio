"use client";

import { useEffect, useState } from "react";

export default function SystemStatus() {
  const [fps, setFps] = useState<number>(60);
  const [memory, setMemory] = useState<string>("8 GB+");
  const [battery, setBattery] = useState<string>("-- %");
  const [time, setTime] = useState<string>("--:--:--");
  const [timezone, setTimezone] = useState<string>("--");
  const [os, setOs] = useState<string>("Linux Bare Metal");
  const [gpu, setGpu] = useState<string>("Hardware Accelerated WebGL");

  useEffect(() => {
    // 1. Time & Timezone
    try {
      setTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    } catch {
      setTimezone("UTC");
    }

    const timer = setInterval(() => {
      const d = new Date();
      setTime(d.toLocaleTimeString("en-US", { hour12: false }));
    }, 1000);

    // 2. Memory
    if (typeof navigator !== "undefined" && (navigator as any).deviceMemory) {
      setMemory(`${(navigator as any).deviceMemory} GB+`);
    }

    // 3. Battery
    if (typeof navigator !== "undefined" && (navigator as any).getBattery) {
      (navigator as any).getBattery().then((bat: any) => {
        const updateBat = () => {
          setBattery(`${Math.floor(bat.level * 100)}% ${bat.charging ? "⚡" : ""}`);
        };
        updateBat();
        bat.addEventListener("levelchange", updateBat);
        bat.addEventListener("chargingchange", updateBat);
      });
    }

    // 4. OS
    if (typeof navigator !== "undefined") {
      const ua = navigator.userAgent;
      if (ua.includes("Linux")) setOs("Linux (Arch / Garuda)");
      else if (ua.includes("Win")) setOs("Windows NT");
      else if (ua.includes("Mac")) setOs("macOS Darwin");
      else if (ua.includes("Android")) setOs("Android OS");
      else setOs("POSIX Compatible");
    }

    // 5. GPU detection
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (gl) {
        const debugInfo = (gl as any).getExtension("WEBGL_debug_renderer_info");
        if (debugInfo) {
          const renderer = (gl as any).getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
          setGpu(renderer.length > 30 ? renderer.substring(0, 30) + "..." : renderer);
        }
      }
    } catch {
      setGpu("WebGL Pipeline");
    }

    // 6. FPS Counter
    let lastTime = performance.now();
    let frames = 0;
    let animId: number;

    const calcFps = () => {
      const now = performance.now();
      frames++;
      if (now >= lastTime + 1000) {
        setFps(Math.round((frames * 1000) / (now - lastTime)));
        frames = 0;
        lastTime = now;
      }
      animId = requestAnimationFrame(calcFps);
    };
    animId = requestAnimationFrame(calcFps);

    return () => {
      clearInterval(timer);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="window-container flex flex-col">
      <div className="flex justify-between items-center border-b border-[#3b4b37] px-2 py-1 bg-[#1c1b1b]/50">
        <span className="font-mono text-xs text-[#b9ccb2]">HTOP_METRICS.SH (BROWSER API)</span>
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
        </div>
      </div>
      <div className="p-6 font-mono text-xs flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <span className="text-[#e5e2e1]">Render Rate (FPS)</span>
          <span className="text-[#00e639] font-bold">{fps}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#e5e2e1]">Device Memory</span>
          <span className="text-[#7df4ff]">{memory}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#e5e2e1]">Battery Level</span>
          <span className="text-[#ffb4ab]">{battery}</span>
        </div>
        <div className="flex justify-between items-center mt-2 border-t border-[#3b4b37] pt-2">
          <span className="text-[#b9ccb2]">Local Time:</span>
          <span className="text-[#00e639]">{time}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#b9ccb2]">Timezone:</span>
          <span className="text-[#7df4ff] truncate max-w-[180px]">{timezone}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#b9ccb2]">Host OS:</span>
          <span className="text-[#e5e2e1] truncate max-w-[180px]">{os}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#b9ccb2]">Active GPU:</span>
          <span className="text-[#e5e2e1] truncate max-w-[180px]">{gpu}</span>
        </div>
      </div>
    </div>
  );
}
