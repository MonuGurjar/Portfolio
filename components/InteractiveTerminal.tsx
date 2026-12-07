"use client";

import { useState, useRef, useEffect } from "react";
import { COMMANDS } from "@/data/portfolioData";

interface InteractiveTerminalProps {
  onOpenCaseStudy?: (id: string) => void;
}

export default function InteractiveTerminal({ onOpenCaseStudy }: InteractiveTerminalProps) {
  const [history, setHistory] = useState<Array<{ type: "input" | "output"; text: string }>>([
    {
      type: "output",
      text: "Type 'help' to see available commands. Try 'profile', 'projects', 'stack', or 'coffee'.",
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sessionIdRef = useRef<string>("");

  useEffect(() => {
    sessionIdRef.current = "sess_" + Math.random().toString(36).substring(2, 12) + Date.now().toString(36);
  }, []);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = async (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    // Add user input to history
    setHistory((prev) => [...prev, { type: "input", text: `guest@unknown_kernel:~$ ${rawCmd}` }]);

    // Log command to backend
    fetch("/api/log-terminal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        command: rawCmd,
        session_id: sessionIdRef.current,
      }),
    }).catch((e) => console.error("Logging error", e));

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    if (cmd === "github") {
      window.open("https://github.com/MonuGurjar", "_blank");
    }

    let response = COMMANDS[cmd];
    if (!response) {
      response = `bash: ${rawCmd}: command not found. Type 'help' for valid commands.`;
    }

    // Append output
    setHistory((prev) => [...prev, { type: "output", text: response }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(inputVal);
      setInputVal("");
    }
  };

  return (
    <section
      id="interactive-terminal"
      className="window-container flex flex-col h-72 md:h-84 cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex justify-between items-center border-b border-[#3b4b37] px-2 py-1 bg-[#1c1b1b]/50">
        <span className="font-mono text-xs text-[#b9ccb2]">TTY1 - INTERACTIVE_SHELL</span>
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
        </div>
      </div>

      <div
        ref={outputRef}
        className="p-4 font-mono text-xs text-[#7df4ff] flex-grow overflow-y-auto terminal-scroll space-y-2 select-text"
      >
        {history.map((item, idx) => (
          <div
            key={idx}
            className={`whitespace-pre-wrap ${
              item.type === "input" ? "text-[#e5e2e1]" : "text-[#00e639]"
            }`}
          >
            {item.text}
          </div>
        ))}
      </div>

      <div className="flex items-center px-4 pb-4 font-mono text-xs">
        <span className="text-[#00e639] mr-2 shrink-0">guest@unknown_kernel:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          className="bg-transparent border-none outline-none text-[#e5e2e1] flex-grow focus:ring-0 p-0 text-xs font-mono"
          autoComplete="off"
          spellCheck="false"
          placeholder="type command..."
        />
      </div>
    </section>
  );
}
