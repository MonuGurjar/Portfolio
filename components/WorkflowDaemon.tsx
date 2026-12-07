const PHASES = [
  {
    phase: "PHASE 01",
    title: "Architectural Design & Systems Modeling",
    active: true,
  },
  {
    phase: "PHASE 02",
    title: "Kernel sysfs & Native Hardware Interfacing",
    active: false,
  },
  {
    phase: "PHASE 03",
    title: "Autonomous AI & High-Throughput Pipelines",
    active: false,
  },
  {
    phase: "PHASE 04",
    title: "Performance Optimization & Relentless Shipping",
    active: false,
  },
];

export default function WorkflowDaemon() {
  return (
    <div className="window-container flex flex-col border-[#7df4ff]/40">
      <div className="flex justify-between items-center border-b border-[#3b4b37] px-2 py-1 bg-[#1c1b1b]/50">
        <span className="font-mono text-xs text-[#b9ccb2]">WORKFLOW_DAEMON</span>
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
        </div>
      </div>
      <div className="p-6 flex flex-col gap-2">
        {PHASES.map((p, idx) => (
          <div
            key={idx}
            className={`border-l-2 pl-4 py-2 transition-colors group cursor-default ${
              p.active
                ? "border-[#7df4ff] bg-[#353534]/20"
                : "border-[#3b4b37] hover:border-[#7df4ff] hover:bg-[#353534]/20"
            }`}
          >
            <span
              className={`font-mono text-[10px] font-bold block ${
                p.active ? "text-[#7df4ff]" : "text-[#b9ccb2] group-hover:text-[#7df4ff]"
              }`}
            >
              {p.phase}
            </span>
            <h4
              className={`font-mono text-sm md:text-base font-semibold ${
                p.active ? "text-[#e5e2e1]" : "text-[#b9ccb2] group-hover:text-[#e5e2e1]"
              }`}
            >
              {p.title}
            </h4>
          </div>
        ))}
      </div>
    </div>
  );
}
