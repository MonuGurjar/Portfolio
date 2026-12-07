"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PROJECTS, PROFILE_INFO, CASE_STUDIES } from "@/data/portfolioData";
import type { CaseStudy, Project, ProjectItem } from "@/types";

export default function RecruiterPage() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [activeModuleIndex, setActiveModuleIndex] = useState<Record<string, number>>({
    corex: 0,
    voidcore: 0,
    medrussia: 0,
    placementai: 0,
  });

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const setModuleForProject = (projectId: string, index: number) => {
    setActiveModuleIndex((prev) => ({ ...prev, [projectId]: index }));
  };

  return (
    <div className="editorial-view bg-[#faf8f5] text-[#1c1917] min-h-screen flex flex-col font-sans selection:bg-[#e7e3da] selection:text-[#1c1917]">
      {/* Top Folio Utility Bar */}
      <div className="border-b border-[#e5e0d8] bg-[#f5f2eb] px-4 py-2 font-mono text-[11px] tracking-wider text-[#78716c] sticky top-0 z-40 no-print">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="font-bold text-[#1c1917] tracking-widest uppercase">
              The Engineering Dossier
            </span>
            <span className="text-[#a8a29e]">•</span>
            <span>ISSUE 2026.1</span>
            <span className="text-[#a8a29e] hidden sm:inline">•</span>
            <span className="hidden sm:inline">EXECUTIVE &amp; TECHNICAL RECRUITING MONOGRAPH</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handlePrint}
              className="hover:text-[#1c1917] flex items-center gap-1 cursor-pointer transition-colors"
              title="Print or Save as PDF"
            >
              <span className="material-symbols-outlined text-sm">print</span>
              <span>PRINT DOSSIER [⌘P]</span>
            </button>
            <span className="text-[#a8a29e]">|</span>
            <Link
              href="/"
              className="text-[#0f766e] hover:text-[#115e59] flex items-center gap-1 font-semibold transition-colors"
            >
              <span className="material-symbols-outlined text-sm">terminal</span>
              <span>TERMINAL OS ↗</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Editorial Container */}
      <main className="flex-grow max-w-6xl mx-auto px-6 py-10 w-full space-y-16">
        {/* Newspaper / Monograph Masthead */}
        <header className="border-b-2 border-[#1c1917] pb-6 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-[#d6d3cd] pb-2 font-mono text-[11px] text-[#78716c] uppercase tracking-widest gap-2">
            <div>FOLIO MONOGRAPH № 26 • SPECIAL APPOINTMENT</div>
            <div>LOCATION: NEW DELHI, INDIA • TIMEZONE: IST (UTC+5:30) • REMOTE-READY</div>
            <div>STATUS: AVAILABLE FOR HIGH-IMPACT ROLES</div>
          </div>

          <div className="text-center py-4">
            <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-[#1c1917] uppercase leading-none">
              The Engineering Dossier
            </h1>
            <p className="font-editorial italic text-base sm:text-lg md:text-xl text-[#57534e] mt-2 max-w-3xl mx-auto">
              A curated monograph on systems architecture, autonomous intelligence &amp; hardware engineering by Monu Gurjar (Unknown Kernel)
            </p>
          </div>

          <div className="border-t border-[#d6d3cd] pt-2 flex flex-wrap justify-between items-center font-mono text-[11px] text-[#78716c] gap-2">
            <span>VOLUME IV // 2026 EDITION</span>
            <span className="font-semibold text-[#1c1917]">{PROFILE_INFO.realName} — SOFTWARE ENGINEER</span>
            <span>PUBLISHED FOR TECHNICAL LEADERSHIP &amp; FOUNDERS</span>
          </div>
        </header>

        {/* Lead Feature Story: The Architect Profile */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Narrative Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#0f766e] font-bold">
                Chapter 00 // Executive Summary &amp; Doctrine
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-[#1c1917] leading-[1.12] tracking-tight">
                Building Systems, Not Just Applications: The Doctrine of Low-Level Control &amp; Autonomous Intelligence
              </h2>
              <p className="font-editorial italic text-lg sm:text-xl text-[#57534e] leading-relaxed">
                Bridging the chasm between raw Linux kernel registers, embedded controller telemetry, and local-first neural agents.
              </p>
            </div>

            <div className="editorial-rule-double pt-6 space-y-4 text-[15px] sm:text-base leading-relaxed text-[#292524] font-serif">
              <p className="editorial-dropcap">
                In an era dominated by superficial middleware and fragile abstractions, <strong>{PROFILE_INFO.realName}</strong> (recognized across the open-source ecosystem as <strong>{PROFILE_INFO.name}</strong>) approaches software engineering through a foundational imperative: <em>Build → Break → Understand Internals → Optimize → Ship</em>. He does not simply assemble user interfaces; he designs complete operational ecosystems spanning direct kernel <code>sysfs</code> hardware manipulation, high-concurrency event buses, native mobile clients, and autonomous artificial intelligence.
              </p>
              <p>
                From reverse-engineering laptop Embedded Controllers (EC) to deliver precise thermal fan curve regulation on Linux, to building privacy-first local desktop assistants executing natural language system commands without cloud telemetry, his systems are distinguished by mechanical sympathy and architectural resilience.
              </p>
            </div>

            {/* Editorial Pull Quote */}
            <div className="border-y-2 border-[#1c1917] py-6 my-6 bg-[#f5f2eb]/60 px-6">
              <blockquote className="font-editorial italic text-xl sm:text-2xl text-[#1c1917] leading-snug">
                &ldquo;True software durability emerges when an engineer understands exactly what the hardware, the kernel, and the runtime are negotiating beneath the surface. Systems should be autonomous, local-first, and relentlessly verified.&rdquo;
              </blockquote>
              <cite className="font-mono text-xs text-[#78716c] uppercase tracking-wider block mt-3 not-italic">
                — {PROFILE_INFO.realName}, Engineering Philosophy
              </cite>
            </div>

            {/* Three Pillars of Competence */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 font-sans">
              <div className="border-l-2 border-[#0f766e] pl-4 space-y-1">
                <span className="font-mono text-xs text-[#0f766e] font-bold uppercase">01 / Kernel &amp; Hardware</span>
                <h4 className="font-bold text-sm text-[#1c1917]">Mechanical Sympathy</h4>
                <p className="text-xs text-[#57534e] leading-relaxed">
                  Direct manipulation of Linux <code>sysfs</code>, V4L2 video buffers, WMI methods, and Embedded Controller registers.
                </p>
              </div>
              <div className="border-l-2 border-[#0f766e] pl-4 space-y-1">
                <span className="font-mono text-xs text-[#0f766e] font-bold uppercase">02 / Autonomous AI</span>
                <h4 className="font-bold text-sm text-[#1c1917]">Local Intelligence</h4>
                <p className="text-xs text-[#57534e] leading-relaxed">
                  Local LLM orchestration, Gemini 2.5 ATS tokenization, and fine-tuned PyTorch computer vision pipelines.
                </p>
              </div>
              <div className="border-l-2 border-[#0f766e] pl-4 space-y-1">
                <span className="font-mono text-xs text-[#0f766e] font-bold uppercase">03 / Multi-Client</span>
                <h4 className="font-bold text-sm text-[#1c1917]">Unified Architecture</h4>
                <p className="text-xs text-[#57534e] leading-relaxed">
                  Synchronous multi-client ecosystems across Next.js web applications, native Kotlin Android, and PostgreSQL.
                </p>
              </div>
            </div>
          </div>

          {/* Dossier Sidebar Column (4 cols) */}
          <aside className="lg:col-span-4 bg-[#f5f2eb] border border-[#d6d3cd] p-6 space-y-6 rounded-xs">
            {/* Archival Portrait */}
            <div className="space-y-3">
              <div className="relative w-full aspect-square border-2 border-[#1c1917] overflow-hidden bg-[#e7e3da]">
                <Image
                  src="/normal-dp.png"
                  alt={PROFILE_INFO.realName}
                  fill
                  className="object-cover filter contrast-[1.05]"
                  priority
                />
              </div>
              <figcaption className="font-mono text-[11px] text-[#78716c] leading-tight border-b border-[#d6d3cd] pb-2">
                <strong>Fig. 1.0</strong> — {PROFILE_INFO.realName} ({PROFILE_INFO.name}), photographed in engineering environment. Arch / Garuda Linux workstation.
              </figcaption>
            </div>

            {/* Candidate Metadata Table */}
            <div className="space-y-2 font-mono text-xs">
              <span className="text-[10px] uppercase tracking-widest text-[#78716c] font-bold block">
                Executive Parameters
              </span>
              <div className="divide-y divide-[#e5e0d8] border-y border-[#d6d3cd]">
                <div className="py-2 flex justify-between">
                  <span className="text-[#78716c]">Role Target:</span>
                  <span className="font-semibold text-right">Software Engineer / AI Architect</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-[#78716c]">Primary OS:</span>
                  <span className="font-semibold text-right">Arch / Garuda (Linux 6.8)</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-[#78716c]">Languages:</span>
                  <span className="font-semibold text-right">Python, Rust, Kotlin, TS, C</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-[#78716c]">Production Systems:</span>
                  <span className="font-semibold text-right">6 Flagship Ecosystems</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-[#78716c]">Integrated Modules:</span>
                  <span className="font-semibold text-right">12 Shipped Components</span>
                </div>
              </div>
            </div>

            {/* Direct Channels */}
            <div className="space-y-2.5 pt-1">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#78716c] font-bold block">
                Direct Inquiries &amp; Profiles
              </span>
              <a
                href={PROFILE_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-between border border-[#1c1917] bg-[#1c1917] text-[#faf8f5] px-3.5 py-2 font-mono text-xs hover:bg-[#38332e] transition-colors rounded-xs font-semibold"
              >
                <span>GitHub [@MonuGurjar]</span>
                <span className="text-[10px]">↗</span>
              </a>
              <a
                href={PROFILE_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-between border border-[#1c1917] bg-transparent text-[#1c1917] px-3.5 py-2 font-mono text-xs hover:bg-[#e7e3da] transition-colors rounded-xs font-semibold"
              >
                <span>LinkedIn Profile</span>
                <span className="text-[10px]">↗</span>
              </a>
              <Link
                href="/#contact-panel"
                className="w-full flex items-center justify-between border border-[#d6d3cd] bg-white text-[#57534e] hover:text-[#1c1917] px-3.5 py-2 font-mono text-xs hover:border-[#1c1917] transition-colors rounded-xs"
              >
                <span>Contact Channel Daemon</span>
                <span className="text-[10px]">↗</span>
              </Link>
            </div>
          </aside>
        </section>

        {/* Executive Metric Ledger */}
        <section className="border-y-2 border-[#1c1917] py-6 grid grid-cols-2 md:grid-cols-4 gap-6 bg-[#f5f2eb]">
          <div className="border-r border-[#d6d3cd] pr-4 last:border-r-0">
            <span className="font-mono text-3xl sm:text-4xl font-bold text-[#1c1917] block">6</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#78716c] block mt-1">
              Flagship Ecosystems
            </span>
          </div>
          <div className="border-r border-[#d6d3cd] pr-4 last:border-r-0">
            <span className="font-mono text-3xl sm:text-4xl font-bold text-[#1c1917] block">12</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#78716c] block mt-1">
              Production Modules
            </span>
          </div>
          <div className="border-r border-[#d6d3cd] pr-4 last:border-r-0">
            <span className="font-mono text-3xl sm:text-4xl font-bold text-[#0f766e] block">Kernel</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#78716c] block mt-1">
              sysfs • EC • V4L2 Control
            </span>
          </div>
          <div>
            <span className="font-mono text-3xl sm:text-4xl font-bold text-[#0f766e] block">AI &amp; Native</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#78716c] block mt-1">
              Gemini 2.5 • Rust • Kotlin
            </span>
          </div>
        </section>

        {/* The Monograph Folio: Flagship Systems */}
        <section className="space-y-12">
          <div className="border-b border-[#1c1917] pb-3 flex flex-col sm:flex-row justify-between items-baseline gap-2">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#0f766e] font-bold block">
                Section II // Portfolio Monograph
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl font-normal text-[#1c1917]">
                Curated Production Systems &amp; Technical Architectures
              </h3>
            </div>
            <span className="font-mono text-xs text-[#78716c]">
              SELECT ANY MODULE TO INSPECT SPECIFICATIONS
            </span>
          </div>

          <div className="space-y-16">
            {PROJECTS.map((project, pIdx) => {
              const currentActiveIdx = activeModuleIndex[project.id] ?? 0;
              const hasItems = Boolean(project.items && project.items.length > 0);
              const activeItem = hasItems && project.items ? project.items[currentActiveIdx] : (project as unknown as ProjectItem);

              return (
                <article
                  key={project.id}
                  className="border-b border-[#d6d3cd] pb-12 space-y-6 last:border-b-0"
                >
                  {/* Article Header */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-baseline gap-2">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-widest text-[#78716c] block">
                        MONOGRAPH CHAPTER 0{pIdx + 1} • {project.category}
                      </span>
                      <h4 className="font-editorial text-2xl sm:text-3xl md:text-4xl text-[#1c1917] font-normal mt-1">
                        {project.title}
                      </h4>
                    </div>
                    <span className="font-mono text-xs px-2.5 py-0.5 border border-[#1c1917] bg-[#f5f2eb] font-bold text-[#1c1917] uppercase">
                      {project.status}
                    </span>
                  </div>

                  <p className="font-serif text-base sm:text-lg text-[#44403c] leading-relaxed max-w-4xl">
                    {project.tagline}
                  </p>

                  {/* Multi-Module Interactive Selector (if ecosystem has items) */}
                  {hasItems && project.items && (
                    <div className="bg-[#f5f2eb] border border-[#d6d3cd] p-5 space-y-4 rounded-xs">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[#e5e0d8] pb-3">
                        <span className="font-mono text-xs uppercase tracking-wider text-[#78716c] font-bold">
                          Integrated Sub-Modules ({project.items.length}):
                        </span>
                        <span className="font-mono text-xs text-[#0f766e]">
                          ACTIVE INSPECTION: {activeItem.name}
                        </span>
                      </div>

                      {/* Tab buttons */}
                      <div className="flex flex-wrap gap-2">
                        {project.items.map((item, mIdx) => (
                          <button
                            key={item.id}
                            onClick={() => setModuleForProject(project.id, mIdx)}
                            className={`font-mono text-xs px-3 py-1.5 uppercase transition-all cursor-pointer rounded-xs ${
                              currentActiveIdx === mIdx
                                ? "bg-[#1c1917] text-[#faf8f5] font-bold shadow-xs"
                                : "bg-white border border-[#d6d3cd] text-[#57534e] hover:border-[#1c1917] hover:text-[#1c1917]"
                            }`}
                          >
                            {item.tabLabel}
                          </button>
                        ))}
                      </div>

                      {/* Active Sub-Module Editorial Breakdown */}
                      <div className="pt-2 space-y-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#0f766e]">
                            &gt; {activeItem.name}
                          </span>
                          <span className="text-[#a8a29e]">•</span>
                          <span className="font-mono text-[11px] text-[#78716c]">
                            {activeItem.category}
                          </span>
                        </div>
                        <p className="font-serif text-sm text-[#292524] leading-relaxed">
                          {activeItem.tagline}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {activeItem.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="font-mono text-[11px] bg-white border border-[#d6d3cd] px-2 py-0.5 text-[#57534e] rounded-xs"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Single item tags if no multi-module carousel */}
                  {!hasItems && (
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="font-mono text-[11px] bg-[#f5f2eb] border border-[#d6d3cd] px-2 py-0.5 text-[#57534e] rounded-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Actions & Verification Links */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#e5e0d8] font-mono text-xs">
                    <div className="flex items-center gap-3">
                      {activeItem.githubUrl && (
                        <a
                          href={activeItem.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:underline flex items-center gap-1 font-semibold text-[#1c1917]"
                        >
                          <span>Inspect Codebase</span>
                          <span className="text-[10px]">↗</span>
                        </a>
                      )}
                      {activeItem.demoUrl && activeItem.demoUrl !== activeItem.githubUrl && (
                        <>
                          <span className="text-[#d6d3cd]">|</span>
                          <a
                            href={activeItem.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#0f766e] hover:underline flex items-center gap-1 font-semibold"
                          >
                            <span>Live System Demonstration</span>
                            <span className="text-[10px]">↗</span>
                          </a>
                        </>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        const study = CASE_STUDIES[activeItem.caseStudyId] || CASE_STUDIES[project.caseStudyId];
                        if (study) setSelectedStudy(study);
                      }}
                      className="border border-[#1c1917] bg-[#faf8f5] hover:bg-[#1c1917] hover:text-[#faf8f5] text-[#1c1917] px-4 py-1.5 font-bold uppercase transition-colors cursor-pointer rounded-xs"
                    >
                      [ Examine Case Study Dossier ]
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Section III: The Technical Arsenal (Comparative Matrix) */}
        <section className="space-y-6 border-t-2 border-[#1c1917] pt-12">
          <div className="space-y-1">
            <span className="font-mono text-xs uppercase tracking-widest text-[#0f766e] font-bold">
              Section III // Technical Competencies
            </span>
            <h3 className="font-editorial text-3xl sm:text-4xl font-normal text-[#1c1917]">
              Architectural Matrix &amp; Stack Competencies
            </h3>
            <p className="font-editorial italic text-base text-[#57534e]">
              Rigorous breakdown of engineering proficiencies across hardware registers, machine learning, and native mobile runtimes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
            <div className="bg-[#f5f2eb] border border-[#d6d3cd] p-6 space-y-4 rounded-xs">
              <div className="border-b border-[#d6d3cd] pb-2">
                <span className="font-mono text-xs text-[#0f766e] uppercase font-bold">Domain I</span>
                <h4 className="font-bold text-base text-[#1c1917] mt-0.5">Systems &amp; Linux Internals</h4>
              </div>
              <ul className="text-xs text-[#44403c] space-y-2 font-mono leading-relaxed">
                <li>• <strong>Linux Kernel Interface</strong>: <code>sysfs</code>, V4L2 device negotiation</li>
                <li>• <strong>Hardware Controls</strong>: Embedded Controller (EC), ACPI, WMI</li>
                <li>• <strong>Languages</strong>: Rust, C, Python, Modern Bash</li>
                <li>• <strong>Desktop Engines</strong>: Slint, PyQt6, GStreamer zero-copy</li>
                <li>• <strong>IPC &amp; Daemons</strong>: D-Bus, Unix Domain Sockets, Systemd</li>
              </ul>
            </div>

            <div className="bg-[#f5f2eb] border border-[#d6d3cd] p-6 space-y-4 rounded-xs">
              <div className="border-b border-[#d6d3cd] pb-2">
                <span className="font-mono text-xs text-[#0f766e] uppercase font-bold">Domain II</span>
                <h4 className="font-bold text-base text-[#1c1917] mt-0.5">Autonomous AI &amp; Vision</h4>
              </div>
              <ul className="text-xs text-[#44403c] space-y-2 font-mono leading-relaxed">
                <li>• <strong>Generative AI</strong>: Gemini 2.5 API, Structured JSON output</li>
                <li>• <strong>Local Runtimes</strong>: Local LLMs via Ollama &amp; GGUF quantization</li>
                <li>• <strong>Computer Vision</strong>: PyTorch, EfficientNetV2, CNNs</li>
                <li>• <strong>Parsing Heuristics</strong>: PDF &amp; DOCX tabular text extraction</li>
                <li>• <strong>Spatial Web</strong>: Three.js, WebGL GLSL procedural shaders</li>
              </ul>
            </div>

            <div className="bg-[#f5f2eb] border border-[#d6d3cd] p-6 space-y-4 rounded-xs">
              <div className="border-b border-[#d6d3cd] pb-2">
                <span className="font-mono text-xs text-[#0f766e] uppercase font-bold">Domain III</span>
                <h4 className="font-bold text-base text-[#1c1917] mt-0.5">Multi-Client Platforms</h4>
              </div>
              <ul className="text-xs text-[#44403c] space-y-2 font-mono leading-relaxed">
                <li>• <strong>Native Mobile</strong>: Kotlin, Jetpack Compose, Room SQLite</li>
                <li>• <strong>Mobile Sync</strong>: Android WorkManager, Delta offline caching</li>
                <li>• <strong>Web Architecture</strong>: Next.js 16 (App Router), React 19, TS</li>
                <li>• <strong>Data Layer</strong>: PostgreSQL, MongoDB, Redis, Edge Caches</li>
                <li>• <strong>API Design</strong>: OpenAPI, RESTful services, WebSocket push</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section IV: The Colophon & Editorial Sign-off */}
        <section className="border-t border-[#d6d3cd] pt-10 pb-6 grid grid-cols-1 md:grid-cols-12 gap-8 text-xs font-mono text-[#78716c]">
          <div className="md:col-span-8 space-y-2">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#1c1917] block">
              Colophon &amp; Publication Notice
            </span>
            <p className="font-serif text-sm text-[#57534e] leading-relaxed max-w-2xl">
              This dossier was composed with digital editorial typography principles, set in <strong>Newsreader</strong> and <strong>Geist Mono</strong>. It is maintained continuously by {PROFILE_INFO.realName} as a rigorous technical account of production architectures. Verified against active GitHub repositories and live deployments.
            </p>
          </div>
          <div className="md:col-span-4 space-y-2 md:text-right">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#1c1917] block">
              Direct Contact
            </span>
            <p className="text-xs text-[#1c1917] font-semibold">
              Available for Staff / Senior Software Engineering &amp; Autonomous AI Architecture roles.
            </p>
            <div className="pt-1">
              <Link
                href="/#contact-panel"
                className="underline hover:text-[#0f766e] text-xs font-bold"
              >
                Access Direct Contact Channel ↗
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Editorial Case Study Modal Drawer */}
      {selectedStudy && (
        <div
          className="fixed inset-0 bg-[#1c1917]/70 z-50 flex justify-center items-center p-4 backdrop-blur-xs no-print"
          onClick={() => setSelectedStudy(null)}
        >
          <div
            className="bg-[#faf8f5] text-[#1c1917] border-2 border-[#1c1917] w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl rounded-xs overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="border-b-2 border-[#1c1917] px-6 py-4 flex justify-between items-center bg-[#f5f2eb]">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#78716c] block">
                  TECHNICAL DOSSIER RECORD // CASE STUDY
                </span>
                <h3 className="font-editorial text-xl sm:text-2xl font-normal text-[#1c1917]">
                  {selectedStudy.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedStudy(null)}
                className="w-8 h-8 flex items-center justify-center border border-[#1c1917] hover:bg-[#1c1917] hover:text-[#faf8f5] transition-colors cursor-pointer font-mono font-bold"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 font-serif text-[15px] leading-relaxed text-[#292524]">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#0f766e] font-bold block mb-1">
                  Overview
                </span>
                <p>{selectedStudy.overview}</p>
              </div>

              <div className="border-l-2 border-[#b91c1c] pl-4 py-0.5">
                <span className="font-mono text-xs uppercase tracking-wider text-[#b91c1c] font-bold block mb-1">
                  Problem Statement
                </span>
                <p>{selectedStudy.problem}</p>
              </div>

              <div className="border-l-2 border-[#0f766e] pl-4 py-0.5">
                <span className="font-mono text-xs uppercase tracking-wider text-[#0f766e] font-bold block mb-1">
                  Architecture &amp; Dataflow
                </span>
                <p className="font-mono text-xs text-[#1c1917] bg-[#f5f2eb] p-3 rounded-xs border border-[#d6d3cd]">
                  {selectedStudy.architecture}
                </p>
              </div>

              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#0f766e] font-bold block mb-2">
                  Verified Engineering Features
                </span>
                <ul className="space-y-1.5 list-disc pl-5 text-sm">
                  {selectedStudy.features.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#d6d3cd] pt-4">
                <span className="font-mono text-xs uppercase tracking-wider text-[#78716c] font-bold block mb-1">
                  Core Implementation Challenge
                </span>
                <p className="text-sm italic text-[#57534e]">{selectedStudy.challenges}</p>
              </div>

              {/* Modal Footer Links */}
              <div className="border-t border-[#d6d3cd] pt-4 flex flex-wrap justify-between items-center font-mono text-xs gap-2">
                <div className="flex items-center gap-3">
                  <a
                    href={selectedStudy.github}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold underline text-[#1c1917]"
                  >
                    View Source Repository ↗
                  </a>
                  {selectedStudy.demo && selectedStudy.demo !== selectedStudy.github && (
                    <a
                      href={selectedStudy.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold underline text-[#0f766e]"
                    >
                      Open Live Demonstration ↗
                    </a>
                  )}
                </div>
                <button
                  onClick={() => setSelectedStudy(null)}
                  className="border border-[#1c1917] px-3 py-1 hover:bg-[#1c1917] hover:text-white transition-colors cursor-pointer"
                >
                  Close Dossier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Editorial Footer */}
      <footer className="border-t border-[#d6d3cd] bg-[#f5f2eb] py-6 text-center font-mono text-xs text-[#78716c] no-print">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>&copy; 2026 {PROFILE_INFO.realName} ({PROFILE_INFO.name}). All rights reserved.</span>
          <span className="text-[#a8a29e]">COMPOSED IN EDITORIAL SERIF &amp; GEIST MONO</span>
        </div>
      </footer>
    </div>
  );
}
