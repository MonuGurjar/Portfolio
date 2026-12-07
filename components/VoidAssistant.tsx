"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  sender: "user" | "void";
  text: string;
}

export default function VoidAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "void",
      text: "SYSTEM_ONLINE. Hello, I am VOID. Ask me anything about Unknown Kernel's projects, systems, or architecture.",
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const historyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sessionIdRef = useRef("");

  useEffect(() => {
    sessionIdRef.current = "sess_void_" + Math.random().toString(36).substring(2, 10);
  }, []);

  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (queryText?: string) => {
    const textToSend = (queryText || inputVal).trim();
    if (!textToSend || isLoading) return;

    setMessages((prev) => [...prev, { sender: "user", text: textToSend }]);
    setInputVal("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          conversation_id: sessionIdRef.current,
        }),
      });

      if (!res.ok) {
        throw new Error("API communication error");
      }

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { sender: "void", text: data.reply || "[VOID]: Communication established." },
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "void",
          text: `[SYSTEM ERROR]: ${err.message || "Failed to reach AI Core. Offline mode active."}`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div id="void-assistant" className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
      {/* Chat Box */}
      {isOpen && (
        <div className="window-container w-[calc(100vw-2rem)] sm:w-88 h-[65vh] sm:h-[420px] mb-2 flex flex-col bg-[#0e0e0e]/95 backdrop-blur-md shadow-[0_0_30px_rgba(0,230,57,0.2)] motion-popover">
          <div className="flex justify-between items-center border-b border-[#3b4b37] px-3 py-2 bg-[#1c1b1b]/90">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00e639] animate-pulse"></span>
              <span className="font-mono text-xs text-[#00e639] font-bold">VOID_ASSISTANT_V2</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#84967e] hover:text-[#ffb4ab] transition-colors p-1"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>

          <div
            ref={historyRef}
            className="p-4 flex-grow overflow-y-auto terminal-scroll font-mono text-xs flex flex-col gap-3"
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`leading-relaxed whitespace-pre-wrap motion-fade-up ${
                  m.sender === "user"
                    ? "text-[#e5e2e1] bg-[#1c1b1b]/80 p-2.5 rounded-xs border-l-2 border-[#7df4ff]"
                    : "text-[#7df4ff] bg-[#201f1f]/50 p-2.5 rounded-xs border-l-2 border-[#00e639]"
                }`}
              >
                <span className="text-[10px] text-[#84967e] block mb-1 font-bold">
                  {m.sender === "user" ? "YOU" : "VOID CORE"}
                </span>
                {m.text}
              </div>
            ))}

            {isLoading && (
              <div className="text-[#00e639] text-xs font-mono animate-pulse flex items-center gap-1.5 p-2">
                <span>&gt;&gt; VOID: Processing neural query...</span>
              </div>
            )}

            {/* Quick Suggestion Chips */}
            <div className="flex flex-wrap gap-1.5 mt-2 pt-2 border-t border-[#3b4b37]/30">
              <button
                className="border border-[#3b4b37] text-[10px] px-2 py-1 hover:bg-[#353534] hover:text-[#00e639] text-[#b9ccb2] transition-colors rounded-xs text-left"
                onClick={() => handleSend("Tell me about CoreX across Web, Android, Linux, and Windows")}
              >
                Tell me about CoreX
              </button>
              <button
                className="border border-[#3b4b37] text-[10px] px-2 py-1 hover:bg-[#353534] hover:text-[#00e639] text-[#b9ccb2] transition-colors rounded-xs text-left"
                onClick={() => handleSend("How does AcerX-Nitro-Sense work on Linux?")}
              >
                How does AcerX work?
              </button>
              <button
                className="border border-[#3b4b37] text-[10px] px-2 py-1 hover:bg-[#353534] hover:text-[#00e639] text-[#b9ccb2] transition-colors rounded-xs text-left"
                onClick={() => handleSend("Explain VoidCore Search and VOID Crawler")}
              >
                VoidCore &amp; Crawler
              </button>
              <button
                className="border border-[#3b4b37] text-[10px] px-2 py-1 hover:bg-[#353534] hover:text-[#00e639] text-[#b9ccb2] transition-colors rounded-xs text-left"
                onClick={() => handleSend("Tell me about MedRussia and PlacementAI")}
              >
                MedRussia &amp; PlacementAI
              </button>
            </div>
          </div>

          <div className="border-t border-[#3b4b37] p-2 flex items-center bg-[#1c1b1b]/80">
            <span className="text-[#00e639] text-xs mr-2 font-mono">&gt;</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              className="bg-transparent border-none outline-none text-[#e5e2e1] w-full font-mono text-xs p-0 focus:ring-0 placeholder-[#84967e]"
              placeholder="Ask VOID anything..."
              autoComplete="off"
              disabled={isLoading}
            />
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100);
          }
        }}
        title="Toggle VOID Assistant"
        className="w-13 h-13 rounded-full bg-[#2a2a2a] border-2 border-[#00e639] flex items-center justify-center text-[#00e639] hover:bg-[#00e639] hover:text-[#131313] transition-all shadow-[0_0_15px_rgba(0,230,57,0.4)] cursor-pointer group active:scale-95"
      >
        <span className="material-symbols-outlined text-2xl group-hover:glitch">
          {isOpen ? "close" : "robot_2"}
        </span>
      </button>
    </div>
  );
}
