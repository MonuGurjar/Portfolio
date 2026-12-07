export default function ArchitectureMap() {
  return (
    <section id="architecture-panel" className="window-container flex flex-col overflow-x-auto">
      <div className="flex justify-between items-center border-b border-[#3b4b37] px-2 py-1 bg-[#1c1b1b]/50">
        <span className="font-mono text-xs text-[#b9ccb2]">
          SYSTEM_ARCHITECTURE_MAP // MULTI-PLATFORM &amp; SYSTEMS
        </span>
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
        </div>
      </div>
      <div className="p-6 min-w-[850px] flex items-center justify-between font-mono text-xs relative select-none">
        {/* Node 1: Multi-Client */}
        <div className="flow-node border-2 border-[#3b4b37] bg-[#201f1f] p-4 text-center rounded-xs w-36">
          <span className="material-symbols-outlined text-[#7df4ff] text-3xl mb-1 block">devices</span>
          Clients<br />
          <span className="text-[10px] text-[#b9ccb2]">Web &amp; Android Kotlin</span>
        </div>

        <div className="flow-arrow w-16 h-px bg-[#3b4b37]/40 flex items-center">
          <div className="packet" style={{ animationDelay: "0s" }}></div>
        </div>

        {/* Node 2: APIs & Gateways */}
        <div className="flow-node border-2 border-[#3b4b37] bg-[#201f1f] p-4 text-center rounded-xs w-36">
          <span className="material-symbols-outlined text-[#72ff70] text-3xl mb-1 block">hub</span>
          APIs &amp; Gateways<br />
          <span className="text-[10px] text-[#b9ccb2]">FastAPI / Node / REST</span>
        </div>

        <div className="flow-arrow w-16 h-px bg-[#3b4b37]/40 flex items-center">
          <div className="packet" style={{ animationDelay: "0.4s" }}></div>
        </div>

        {/* Node 3: AI Orchestrator */}
        <div className="flow-node border-2 border-[#00e639] bg-[#201f1f] p-4 text-center shadow-[0_0_12px_rgba(0,230,57,0.3)] rounded-xs w-44">
          <span className="material-symbols-outlined text-[#00e639] text-3xl mb-1 block">psychology</span>
          Autonomous AI<br />
          <span className="text-[10px] text-[#b9ccb2]">Gemini 2.5 • PyTorch • LLM</span>
        </div>

        <div className="flow-arrow w-16 h-px bg-[#3b4b37]/40 flex items-center">
          <div className="packet" style={{ animationDelay: "0.8s" }}></div>
        </div>

        {/* Node 4: Kernel & Native */}
        <div className="flow-node border-2 border-[#7df4ff] bg-[#201f1f] p-4 text-center shadow-[0_0_12px_rgba(125,244,255,0.25)] rounded-xs w-44">
          <span className="material-symbols-outlined text-[#7df4ff] text-3xl mb-1 block">memory</span>
          Kernel &amp; Native<br />
          <span className="text-[10px] text-[#b9ccb2]">sysfs • V4L2 • Rust • Slint</span>
        </div>

        <div className="flow-arrow w-16 h-px bg-[#3b4b37]/40 flex items-center">
          <div className="packet" style={{ animationDelay: "1.2s" }}></div>
        </div>

        {/* Node 5: Storage */}
        <div className="flow-node border-2 border-[#3b4b37] bg-[#201f1f] p-4 text-center flex gap-2 rounded-xs">
          <div>
            <span className="material-symbols-outlined text-[#7df4ff] text-3xl mb-1 block">database</span>
            PostgreSQL
          </div>
          <div className="border-l border-[#3b4b37] pl-2">
            <span className="material-symbols-outlined text-[#ffb4ab] text-3xl mb-1 block">layers</span>
            MongoDB
          </div>
        </div>
      </div>
    </section>
  );
}
