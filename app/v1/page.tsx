"use client";

import { useState, useRef, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  PROFILE_INFO,
  PROJECTS,
  CASE_STUDIES,
  PRODUCTION_ENDPOINTS,
  WORKSTATION_SPECS,
  AI_MODELS,
} from "@/data/portfolioData";
import { Project, CaseStudy } from "@/types";
import AnimatedCounter from "@/components/v1/AnimatedCounter";
import TiltProjectCard from "@/components/v1/TiltProjectCard";
import MagneticButton from "@/components/v1/MagneticButton";
import CaseStudyDrawer from "@/components/v1/CaseStudyDrawer";
import {
  ArrowUpRight,
  Cpu,
  GitBranch,
  Globe,
  Layers,
  ExternalLink,
  Sparkles,
  Terminal,
  Zap,
  ChevronRight,
} from "lucide-react";

type FilterKey = "all" | "cross-platform" | "ai-search" | "linux" | "mobile";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Ecosystems" },
  { key: "cross-platform", label: "Cross-Platform" },
  { key: "ai-search", label: "AI & Search" },
  { key: "linux", label: "Linux & Hardware" },
  { key: "mobile", label: "Android / Kotlin" },
];

const NAV_SECTIONS = [
  { id: "v1-hero", label: "Overview" },
  { id: "v1-projects", label: "Ecosystems" },
  { id: "v1-endpoints", label: "Endpoints" },
  { id: "v1-workstation", label: "Workstation" },
];

export default function V1MotionShowcasePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  const [activeNav, setActiveNav] = useState("v1-hero");
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [expandedSpecIndex, setExpandedSpecIndex] = useState<number | null>(0);

  // Global scroll progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  // Hero scroll-linked parallax
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroScroll, [0, 1], [0, 110]);
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.15]);
  const watermarkX = useTransform(heroScroll, [0, 1], ["0%", "-14%"]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((p) => {
      const text = `${p.id} ${p.category} ${p.tags.join(" ")}`.toLowerCase();
      if (activeFilter === "cross-platform") {
        return Boolean(p.items && p.items.length > 1);
      }
      if (activeFilter === "ai-search") {
        return (
          text.includes("ai") ||
          text.includes("gemini") ||
          text.includes("opensearch") ||
          text.includes("ollama")
        );
      }
      if (activeFilter === "linux") {
        return (
          text.includes("linux") ||
          text.includes("rust") ||
          text.includes("gtk") ||
          text.includes("arch")
        );
      }
      if (activeFilter === "mobile") {
        return text.includes("kotlin") || text.includes("android");
      }
      return true;
    });
  }, [activeFilter]);

  const totalModulesCount = useMemo(
    () =>
      PROJECTS.reduce(
        (acc, p) => acc + (p.items && p.items.length > 0 ? p.items.length : 1),
        0
      ),
    []
  );

  const handleInspectCaseStudy = (studyId: string, project: Project) => {
    const study = CASE_STUDIES[studyId];
    if (study) {
      setSelectedStudy(study);
      setSelectedProject(project);
    }
  };

  const handleSelectStudyInDrawer = (studyId: string) => {
    const study = CASE_STUDIES[studyId];
    if (study) {
      setSelectedStudy(study);
    }
  };

  const handleCloseDrawer = useCallback(() => {
    setSelectedStudy(null);
    setSelectedProject(null);
  }, []);

  // Hide global CRT scanline overlay while on /v1 for clean studio glassmorphism
  useEffect(() => {
    const scanlinesEl = document.querySelector<HTMLElement>(".scanlines");
    if (!scanlinesEl) return;
    const prevDisplay = scanlinesEl.style.display;
    scanlinesEl.style.display = "none";
    return () => {
      scanlinesEl.style.display = prevDisplay;
    };
  }, []);

  // Sync shared-layout nav pill with scroll position
  useEffect(() => {
    const elements = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveNav(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const heroWords = PROFILE_INFO.tagline.split(" ");

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#07080c] text-zinc-100 relative overflow-x-hidden selection:bg-[#00e639] selection:text-black"
    >
      {/* Spring Scroll Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#00e639] via-[#7df4ff] to-[#00e639] z-[90]"
      />

      {/* Ambient Kinetic Background Orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 25, 0],
            scale: [1, 1.08, 0.95, 1],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-[#00e639]/10 blur-[130px]"
        />
        <motion.div
          animate={{
            x: [0, -50, 30, 0],
            y: [0, 40, -25, 0],
            scale: [1, 0.92, 1.1, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 -right-40 w-[560px] h-[560px] rounded-full bg-[#7df4ff]/10 blur-[140px]"
        />
      </div>

      {/* Floating Glass Navbar */}
      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 xl:px-14">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="w-full rounded-2xl border border-white/10 bg-zinc-950/75 backdrop-blur-xl px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#00e639] to-[#7df4ff] text-black font-mono font-bold text-xs">
              UK
            </span>
            <div className="hidden sm:block">
              <p className="text-xs font-mono font-semibold text-white">
                {PROFILE_INFO.name}
              </p>
              <p className="text-[10px] font-mono text-[#00e639]">
                V1 // FRAMER MOTION EDITION
              </p>
            </div>
          </div>

          {/* Shared-layout Nav Pills */}
          <div className="hidden md:flex items-center gap-1 rounded-xl bg-white/[0.04] p-1 border border-white/5">
            {NAV_SECTIONS.map((sec) => {
              const isActive = activeNav === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`relative px-3.5 py-1.5 text-xs font-mono rounded-lg transition-colors cursor-pointer ${
                    isActive ? "text-black font-semibold" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="v1-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-[#00e639]"
                    />
                  )}
                  <span className="relative z-10">{sec.label}</span>
                </button>
              );
            })}
          </div>

          {/* Route Switcher */}
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-mono text-zinc-300 hover:text-white hover:border-white/25 transition-colors"
            >
              Classic /
            </Link>
            <Link
              href="/v2"
              className="rounded-lg border border-[#7df4ff]/30 bg-[#7df4ff]/10 px-2.5 py-1.5 text-[11px] font-mono text-[#7df4ff] hover:bg-[#7df4ff]/20 transition-colors"
            >
              Cyberdeck /v2
            </Link>
          </div>
        </motion.nav>
      </header>

      <main className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 pt-24 pb-24 space-y-24">
        {/* 1. KINETIC HERO SECTION */}
        <section
          id="v1-hero"
          ref={heroRef}
          className="relative pt-6 pb-6 min-h-[calc(100dvh-7rem)] flex flex-col justify-center"
        >
          {/* Parallax Background Watermark */}
          <motion.div
            style={{ x: watermarkX }}
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-6 left-0 right-0 overflow-hidden opacity-[0.04]"
          >
            <p className="text-[7rem] sm:text-[11rem] font-mono font-black tracking-tighter whitespace-nowrap text-white">
              SYSTEMS // NOT JUST APPS
            </p>
          </motion.div>

          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            className="space-y-8 relative z-10"
          >
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#00e639]/30 bg-[#00e639]/10 px-4 py-1.5 text-xs font-mono text-[#00e639]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00e639] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00e639]" />
              </span>
              {PROFILE_INFO.realName} ({PROFILE_INFO.name}) • {PROFILE_INFO.role}
            </motion.div>

            {/* Masked Word-by-Word Kinetic Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.06]">
                {heroWords.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className="inline-block overflow-hidden mr-[0.26em] align-bottom"
                  >
                    <motion.span
                      initial={{ y: "115%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 22,
                        delay: 0.08 + idx * 0.055,
                      }}
                      className={`inline-block ${
                        word.toLowerCase().includes("products,") ||
                        word.toLowerCase().includes("platforms")
                          ? "bg-gradient-to-r from-[#00e639] to-[#7df4ff] bg-clip-text text-transparent"
                          : ""
                      }`}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className="max-w-2xl text-base sm:text-lg text-zinc-300 leading-relaxed"
              >
                {PROFILE_INFO.focus} —{" "}
                <span className="text-[#7df4ff] font-mono text-sm">
                  {PROFILE_INFO.environment}
                </span>
              </motion.p>
            </div>

            {/* Approach Pipeline Pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.58, duration: 0.5 }}
              className="flex flex-wrap items-center gap-2"
            >
              {PROFILE_INFO.approach.split(" → ").map((step, idx, arr) => (
                <div key={step} className="flex items-center gap-2">
                  <motion.span
                    whileHover={{ scale: 1.07, borderColor: "#00e639" }}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-mono text-zinc-200"
                  >
                    {step}
                  </motion.span>
                  {idx < arr.length - 1 && (
                    <ChevronRight className="w-3.5 h-3.5 text-[#00e639]" />
                  )}
                </div>
              ))}
            </motion.div>

            {/* Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticButton
                onClick={() => scrollToSection("v1-projects")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#00e639] px-6 py-3 text-sm font-mono font-semibold text-black shadow-[0_0_30px_rgba(0,230,57,0.35)] hover:shadow-[0_0_45px_rgba(0,230,57,0.55)] transition-shadow cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Explore Ecosystems
              </MagneticButton>

              <MagneticButton
                href={PROFILE_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-mono text-white hover:bg-white/10 transition-colors"
              >
                <GitBranch className="w-4 h-4" />
                GitHub
                <ArrowUpRight className="w-4 h-4 text-zinc-400" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#7df4ff]/25 bg-[#7df4ff]/10 px-5 py-3 text-sm font-mono text-[#7df4ff] hover:bg-[#7df4ff]/20 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                LinkedIn
              </MagneticButton>
            </motion.div>
          </motion.div>
        </section>

        {/* 2. ANIMATED STAT COUNTERS */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Production Ecosystems",
              value: PROJECTS.length,
              suffix: "",
              accent: "text-[#00e639]",
            },
            {
              label: "Shipped Modules & Apps",
              value: totalModulesCount,
              suffix: "+",
              accent: "text-[#7df4ff]",
            },
            {
              label: "Live Endpoints",
              value: PRODUCTION_ENDPOINTS.length,
              suffix: "",
              accent: "text-[#00e639]",
            },
            {
              label: "AI & Kernel Pipelines",
              value: AI_MODELS.length,
              suffix: "",
              accent: "text-[#7df4ff]",
            },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 22,
                delay: idx * 0.08,
              }}
              whileHover={{ y: -4, borderColor: "rgba(0,230,57,0.4)" }}
              className="rounded-2xl border border-white/10 bg-zinc-900/60 backdrop-blur-xl p-6 space-y-2"
            >
              <p className={`text-3xl sm:text-4xl font-mono font-bold ${stat.accent}`}>
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </section>

        {/* 3. INTERACTIVE 3D TILT PROJECT ECOSYSTEMS */}
        <section id="v1-projects" className="space-y-8 scroll-mt-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-2"
            >
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00e639]">
                <Layers className="w-4 h-4" />
                Shipped Architecture
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Interactive Ecosystems
              </h2>
              <p className="text-sm text-zinc-400 max-w-xl">
                Hover cards for 3D spring tilt & spotlight tracking, switch platform
                tabs inside multi-client projects, and open full engineering case studies.
              </p>
            </motion.div>

            {/* Shared-Layout Category Filter */}
            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-zinc-900/80 p-1.5">
              {FILTERS.map((f) => {
                const isActive = activeFilter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setActiveFilter(f.key)}
                    className={`relative px-3.5 py-1.5 text-xs font-mono rounded-xl transition-colors cursor-pointer ${
                      isActive
                        ? "text-black font-semibold"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="v1-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 28,
                        }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#00e639] to-[#7df4ff]"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <TiltProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onInspectCaseStudy={handleInspectCaseStudy}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* 4. PRODUCTION ENDPOINTS & AI PIPELINES */}
        <section id="v1-endpoints" className="space-y-10 scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-2"
          >
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#7df4ff]">
              <Globe className="w-4 h-4" />
              Live Infrastructure
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Production Endpoints & AI Models
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCTION_ENDPOINTS.map((ep, idx) => (
              <motion.a
                key={ep.domain}
                href={ep.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 22,
                  delay: idx * 0.06,
                }}
                whileHover={{ y: -5, scale: 1.015 }}
                className="group rounded-2xl border border-white/10 bg-zinc-900/65 backdrop-blur-xl p-5 flex flex-col justify-between gap-4 hover:border-[#00e639]/40 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white group-hover:text-[#00e639] transition-colors">
                      {ep.name}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-mono ${ep.statusColor}`}
                    >
                      {ep.status}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-[#7df4ff] truncate">
                    {ep.domain}
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {ep.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
                  <div className="flex flex-wrap gap-1">
                    {ep.stack.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] font-mono text-zinc-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#00e639] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.a>
            ))}
          </div>

          {/* Active AI & Daemon Pipelines */}
          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 backdrop-blur-xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00e639]">
              <Zap className="w-4 h-4" />
              Active AI & Daemon Pipelines
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {AI_MODELS.map((model, idx) => (
                <motion.div
                  key={model.name}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="rounded-xl border border-white/10 bg-black/40 p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#00e639] animate-pulse" />
                    <span className="text-[10px] font-mono text-[#7df4ff]">
                      {model.status}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-white">
                    {model.name}
                  </p>
                  <p className="text-[11px] text-zinc-400 leading-snug">
                    {model.specs}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. WORKSTATION & KERNEL SPECS */}
        <section id="v1-workstation" className="space-y-8 scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-2"
          >
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00e639]">
              <Cpu className="w-4 h-4" />
              Hardware & Kernel
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Workstation & Edge Mesh
            </h2>
          </motion.div>

          <div className="space-y-3">
            {WORKSTATION_SPECS.map((spec, idx) => {
              const isOpen = expandedSpecIndex === idx;
              return (
                <motion.div
                  key={spec.label}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => setExpandedSpecIndex(isOpen ? null : idx)}
                  className="rounded-2xl border border-white/10 bg-zinc-900/65 backdrop-blur-xl p-5 cursor-pointer hover:border-[#00e639]/35 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Terminal className="w-4 h-4 text-[#00e639]" />
                      <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                        {spec.label}
                      </span>
                    </div>
                    <span className="text-sm font-mono font-semibold text-white">
                      {spec.value}
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 mt-3 border-t border-white/10 text-xs sm:text-sm text-zinc-300">
                          {spec.detail}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Case Study Slide-Over Drawer */}
      <CaseStudyDrawer
        study={selectedStudy}
        project={selectedProject}
        onSelectStudy={handleSelectStudyInDrawer}
        onClose={handleCloseDrawer}
      />
    </div>
  );
}
