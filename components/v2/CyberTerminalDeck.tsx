"use client";

import React, { useState, useEffect, useRef } from "react";
import { COMMANDS } from "@/data/portfolioData";
import { Terminal as TerminalIcon } from "lucide-react";

interface HistoryEntry {
  cmd: string;
  output: string;
}

const QUICK_COMMANDS = ["whoami", "projects", "stack", "endpoints", "models", "coffee"];

export default function CyberTerminalDeck() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      cmd: "profile",
      output: COMMANDS.profile,
    },
  ]);
  const [streamingOutput, setStreamingOutput] = useState<string>("");
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, streamingOutput]);

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (cmd === "clear") {
      setHistory([]);
      setStreamingOutput("");
      setIsStreaming(false);
      return;
    }

    const response =
      COMMANDS[cmd] ||
      `bash: ${cmd}: command not found. Type 'help' for available commands.`;

    setIsStreaming(true);
    setStreamingOutput("");
    let idx = 0;

    timerRef.current = setInterval(() => {
      idx += Math.max(2, Math.ceil(response.length / 45));
      if (idx >= response.length) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setHistory((prev) => [...prev, { cmd: rawCmd, output: response }]);
        setStreamingOutput("");
        setIsStreaming(false);
      } else {
        setStreamingOutput(response.slice(0, idx));
      }
    }, 16);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isStreaming || !input.trim()) return;
    const current = input;
    setInput("");
    runCommand(current);
  };

  return (
    <div className="border border-[#00e639]/40 bg-[#050807]/90 backdrop-blur-md shadow-[0_0_30px_rgba(0,230,57,0.12)]">
      {/* Terminal Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#00e639]/30 bg-[#00e639]/10 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-[#00e639]">
          <TerminalIcon className="w-4 h-4" />
          <span className="font-bold">CYBERDECK_TTY0 // STREAMING SHELL</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_COMMANDS.map((qc) => (
            <button
              key={qc}
              type="button"
              disabled={isStreaming}
              onClick={() => runCommand(qc)}
              className="border border-[#00e639]/30 bg-black/60 px-2 py-0.5 text-[10px] font-mono text-[#7df4ff] hover:border-[#00e639] hover:text-[#00e639] disabled:opacity-40 cursor-pointer transition-colors"
            >
              ${qc}
            </button>
          ))}
        </div>
      </div>

      {/* Output Log */}
      <div
        ref={scrollRef}
        className="h-64 overflow-y-auto p-4 font-mono text-xs space-y-3 terminal-scroll"
      >
        {history.map((entry, idx) => (
          <div key={`${entry.cmd}-${idx}`} className="space-y-1">
            <div className="text-[#7df4ff]">
              <span className="text-[#00e639]">root@unknown-kernel</span>:~$ {entry.cmd}
            </div>
            <pre className="whitespace-pre overflow-x-auto text-zinc-200 leading-relaxed">
              {entry.output}
            </pre>
          </div>
        ))}

        {isStreaming && (
          <div className="space-y-1">
            <div className="text-[#00e639] text-[10px] animate-pulse">
              [STREAMING_BUFFER...]
            </div>
            <pre className="whitespace-pre overflow-x-auto text-[#00e639] leading-relaxed">
              {streamingOutput}
              <span className="inline-block w-2 h-3.5 bg-[#00e639] ml-0.5 animate-pulse" />
            </pre>
          </div>
        )}
      </div>

      {/* Input Prompt */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[#00e639]/25 bg-black/70 px-4 py-2.5 font-mono text-xs"
      >
        <span className="text-[#00e639] shrink-0">root@kernel:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type 'help', 'projects', 'stack', 'clear'..."
          className="w-full bg-transparent text-zinc-100 placeholder-zinc-600 focus:outline-none"
        />
      </form>
    </div>
  );
}
