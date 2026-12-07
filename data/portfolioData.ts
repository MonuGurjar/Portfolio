import { Project, CaseStudy, AIModelStatus, ProductionEndpoint, WorkstationSpec } from "@/types";

export const PROFILE_INFO = {
  name: "Unknown Kernel",
  realName: "Monu Gurjar",
  role: "Software Engineer",
  focus: "Autonomous AI • Cross-Platform Ecosystems • Linux Systems",
  environment: "Linux (Arch / Garuda / Custom Kernel Tooling)",
  approach: "Build → Break → Understand Internals → Optimize → Ship",
  philosophy: "Building systems, not just apps.",
  tagline: "Building complete products, platforms and developer tools.",
  github: "https://github.com/MonuGurjar",
  portfolio: "https://portfolio.voidcore.me",
  linkedin: "https://linkedin.com/in/m0nugurjar",
  email: "contact@example.com",
};

export const PROJECTS: Project[] = [
  {
    id: "corex",
    name: "CoreX",
    title: "CoreX — Cross-Platform Real-Time Messaging Ecosystem",
    tagline:
      "Modern cross-platform messaging platform blending Telegram's broadcast speed with WhatsApp's status stories, powered by a unified Socket.IO, Drizzle, PostgreSQL, Redis & S3 backend across Web, Android, Linux, and Windows.",
    category: "[Web / Android / Linux / Windows]",
    status: "ACTIVE",
    tags: ["Kotlin", "React 18", "GTK3 / WebKitGTK", "Socket.IO", "PostgreSQL", "Redis"],
    githubUrl: "https://github.com/MonuGurjar/CoreX",
    demoUrl: "https://corex.voidcore.me",
    caseStudyId: "corex-web",
    items: [
      {
        id: "corex-web",
        name: "CoreX Web Client",
        tabLabel: "web",
        title: "CoreX Web Client — Liquid Glass Real-Time Messaging",
        tagline:
          "React 18 + Vite web client featuring circular status story rings, capsule channel tabs, squircle message bubbles, and glowing audio waveform voice-note cards.",
        category: "[React 18 / Vite / Socket.IO]",
        status: "ACTIVE",
        tags: ["React 18", "Vite", "WebSockets", "Liquid Glass UI", "TypeScript"],
        githubUrl: "https://github.com/MonuGurjar/CoreX",
        demoUrl: "https://corex.voidcore.me",
        caseStudyId: "corex-web",
      },
      {
        id: "corex-android",
        name: "CoreX Android Client",
        tabLabel: "android",
        title: "CoreX Android — Native Kotlin Messaging Client",
        tagline:
          "Native Kotlin Android client synced with CoreX-Server for real-time messaging, broadcast channels, status reels, and media uploads via S3 presigned URLs.",
        category: "[Kotlin / Android / Real-Time]",
        status: "ACTIVE",
        tags: ["Kotlin", "Android SDK", "Socket.IO", "Firebase", "REST API"],
        githubUrl: "https://github.com/MonuGurjar/CoreX",
        demoUrl: "https://t.me/CoreX_By_VoidCore",
        caseStudyId: "corex-android",
      },
      {
        id: "corex-linux",
        name: "CoreX Linux Desktop Client",
        tabLabel: "linux",
        title: "CoreX Linux — Native C + GTK+ 3.0 & WebKitGTK Client",
        tagline:
          "Lightweight native Linux desktop binary compiled in C with GTK+ 3.0 and WebKitGTK 4.1 for hardware-accelerated GNOME/Linux desktop integration.",
        category: "[C / GTK+ 3.0 / WebKitGTK 4.1]",
        status: "ACTIVE",
        tags: ["C", "GTK+ 3.0", "WebKitGTK 4.1", "Makefile", "Desktop Entry"],
        githubUrl: "https://github.com/MonuGurjar/CoreX",
        caseStudyId: "corex-linux",
      },
      {
        id: "corex-windows",
        name: "CoreX Windows Client",
        tabLabel: "windows",
        title: "CoreX Windows — Desktop Messaging Client",
        tagline:
          "Native Windows desktop client connected to the unified CoreX-Server (Express, Socket.IO, Drizzle ORM, PostgreSQL, Redis) for seamless multi-device sync.",
        category: "[Windows Desktop / Real-Time Sync]",
        status: "ACTIVE",
        tags: ["Windows", "CoreX-Server", "Socket.IO", "Drizzle ORM", "S3"],
        githubUrl: "https://github.com/MonuGurjar/CoreX-Server",
        caseStudyId: "corex-windows",
      },
    ],
  },
  {
    id: "voidcore",
    name: "VoidCore",
    title: "VoidCore — Privacy-First Search Engine & Indexing Crawler",
    tagline:
      "Zero-knowledge search infrastructure combining a React 19 + Aiven OpenSearch Okapi BM25 search engine with a decoupled Gemini Flash indexing crawler console.",
    category: "[OpenSearch BM25 / Gemini Flash / React 19]",
    status: "ACTIVE",
    tags: ["React 19", "TypeScript", "OpenSearch BM25", "Gemini Flash", "Python", "Supabase"],
    githubUrl: "https://github.com/MonuGurjar/search-engine",
    demoUrl: "https://voidcore.me",
    caseStudyId: "void-search",
    items: [
      {
        id: "void-search",
        name: "VOID Search (VoidCore)",
        tabLabel: "search-engine",
        title: "VOID Search — Privacy-First Okapi BM25 Search Engine",
        tagline:
          "A minimalist, zero-knowledge search engine powered by React 19, TypeScript, Vite, Tailwind CSS v4, Vercel Serverless Functions, and Aiven OpenSearch with Okapi BM25 ranking.",
        category: "[OpenSearch / Okapi BM25 / React 19]",
        status: "ACTIVE",
        tags: ["React 19", "TypeScript", "Vite", "Tailwind v4", "OpenSearch BM25", "Vercel"],
        githubUrl: "https://github.com/MonuGurjar/search-engine",
        demoUrl: "https://voidcore.me",
        caseStudyId: "void-search",
      },
      {
        id: "crawler",
        name: "VOID Crawler",
        tabLabel: "crawler",
        title: "VOID Crawler — Indexing Control Console & Gemini AI Enricher",
        tagline:
          "Decoupled internal engineering console for VOID Search featuring URL scope presets, deep metadata harvesting, server-side Gemini Flash AI enrichment, and 8-thread worker telemetry.",
        category: "[React 19 / Gemini AI / Python Workers]",
        status: "ACTIVE",
        tags: ["React 19", "TypeScript", "Gemini Flash", "Python", "Supabase", "Vite"],
        githubUrl: "https://github.com/MonuGurjar/crawler",
        demoUrl: "https://crawler-blond-rho.vercel.app",
        caseStudyId: "crawler",
      },
    ],
  },
  {
    id: "acerx",
    name: "AcerX-Nitro-Sense",
    title: "AcerX — Open-Source NitroSense Alternative for Linux",
    tagline:
      "Unified hardware management suite for Acer Nitro V 15 & Predator laptops on Linux, uniting Linuwu-Sense kernel driver, a Rust daemon (void-controld), and a Tauri v2 + React 19 UI.",
    category: "[Rust Daemon / Tauri v2 / Linux sysfs]",
    status: "ACTIVE",
    tags: ["Rust", "Tauri v2", "React 19", "TypeScript", "Linuwu-Sense", "ACPI / WMI"],
    githubUrl: "https://github.com/MonuGurjar/AcerX-Nitro-Sense",
    caseStudyId: "acerx",
  },
  {
    id: "void-assistant",
    name: "VOID Linux AI Assistant",
    title: "VOID — Autonomous Local-First Linux AI Assistant",
    tagline:
      "Privacy-first, local-first AI companion for Arch & Garuda Linux that translates natural language into autonomous Bash execution, system control, and live hardware telemetry via Ollama / vLLM.",
    category: "[Local LLMs / Arch & Garuda / Bash]",
    status: "ACTIVE",
    tags: ["Ollama / vLLM", "TypeScript", "Streaming SSE", "Arch / Garuda", "Bash Execution"],
    githubUrl: "https://github.com/MonuGurjar/VOID-Linux-ai-assistant",
    caseStudyId: "void-assistant",
  },
  {
    id: "medrussia",
    name: "MedRussia",
    title: "MedRussia — Sovereign Medical Education Abroad Platform",
    tagline:
      "End-to-end NMC FMGL-compliant MBBS admissions & university governance platform spanning a React 19 web portal and a native Kotlin Jetpack Compose Android app backed by Supabase.",
    category: "[Web + Native Kotlin Android + Supabase]",
    status: "ACTIVE",
    tags: ["React 19", "Kotlin", "Jetpack Compose", "Supabase", "PostgreSQL", "Gemini AI"],
    githubUrl: "https://github.com/MonuGurjar/MedRussia",
    demoUrl: "https://medrussia.voidcore.me",
    caseStudyId: "medrussia-web",
    items: [
      {
        id: "medrussia-web",
        name: "MedRussia Web Portal",
        tabLabel: "web",
        title: "MedRussia Web — React 19 & Supabase Admissions Portal",
        tagline:
          "Responsive web platform built with React 19, Vite, TypeScript, Recharts, and Zod for university dossiers, 6-year multi-currency fee schedules, and NMC compliance tracking.",
        category: "[React 19 / TypeScript / Supabase]",
        status: "ACTIVE",
        tags: ["React 19", "Vite", "TypeScript", "Recharts", "Zod", "Supabase"],
        githubUrl: "https://github.com/MonuGurjar/MedRussia",
        demoUrl: "https://medrussia.voidcore.me",
        caseStudyId: "medrussia-web",
      },
      {
        id: "medrussia-android",
        name: "MedRussia Android App",
        tabLabel: "android",
        title: "MedRussia Android — Kotlin & Jetpack Compose Client",
        tagline:
          "Native Kotlin 2.0+ & Material 3 app featuring 38+ Russian medical university dossiers, 6-year INR/RUB budget calculator, 5-stage KYC tracker, document vault, and Gemini AI counselor.",
        category: "[Kotlin 2.0 / Jetpack Compose / MVI]",
        status: "ACTIVE",
        tags: ["Kotlin", "Jetpack Compose", "Supabase", "Coil", "Gemini AI"],
        githubUrl: "https://github.com/MonuGurjar/med-russia-android",
        caseStudyId: "medrussia-android",
      },
    ],
  },
  {
    id: "placementai",
    name: "PlacementAI",
    title: "PlacementAI — Gemini 2.5 AI Career & Placement Ecosystem",
    tagline:
      "Full-stack placement preparation ecosystem powered by Gemini 2.5 AI for real-time ATS resume scoring (.pdf/.docx/.txt), company roadmaps, mock interviews, and DSA tracking across Web and Android.",
    category: "[Gemini 2.5 AI / Next.js 16 / Kotlin]",
    status: "ACTIVE",
    tags: ["Next.js 16", "React 19", "Gemini 2.5 AI", "Kotlin", "MongoDB", "Room DB"],
    githubUrl: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
    demoUrl: "https://placement.voidcore.me",
    caseStudyId: "placementai-web",
    items: [
      {
        id: "placementai-web",
        name: "PlacementAI Web Platform",
        tabLabel: "web",
        title: "PlacementAI Web — Next.js 16 & Gemini 2.5 ATS Platform",
        tagline:
          "Next.js 16 + React 19 platform with drag-and-drop PDF/DOCX/TXT ATS resume analyzer, company-specific hiring roadmaps, AI mock interview simulator, DSA tracker, and MongoDB persistence.",
        category: "[Next.js 16 / Gemini 2.5 / MongoDB]",
        status: "ACTIVE",
        tags: ["Next.js 16", "React 19", "@google/genai", "MongoDB", "Mongoose"],
        githubUrl: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
        demoUrl: "https://placement.voidcore.me",
        caseStudyId: "placementai-web",
      },
      {
        id: "placementai-android",
        name: "PlacementAI Android App",
        tabLabel: "android",
        title: "PlacementAI Android — Kotlin & Voice AI Interview Client",
        tagline:
          "Native Kotlin 2.x + Jetpack Compose Material 3 app with PDF ATS scanner, SpeechRecognizer voice AI mock interview room, offline-first Room DB DSA tracker, and company playbooks.",
        category: "[Kotlin 2.x / Jetpack Compose / Room DB]",
        status: "ACTIVE",
        tags: ["Kotlin", "Jetpack Compose", "Room DB", "Retrofit 2", "SpeechRecognizer"],
        githubUrl: "https://github.com/MonuGurjar/placement-ai-android",
        caseStudyId: "placementai-android",
      },
    ],
  },
];

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "corex-web": {
    id: "corex-web",
    title: "CoreX Web Client — Liquid Glass Real-Time Messaging",
    overview:
      "Modern cross-platform messaging web client combining WhatsApp-style circular status story rings with Telegram's capsule channel tabs and squircle message bubbles.",
    problem:
      "Messaging apps often fragment user experience across platforms or clutter interfaces with noisy channel chrome instead of clean real-time communication.",
    architecture:
      "React 18 + Vite Web Client ↔ Socket.IO & REST API (CoreX-Server) ↔ Drizzle ORM / PostgreSQL + Redis + AWS S3 Presigned Media.",
    dataset: "Real-time chat messages, broadcast channels, status story reels, and voice-note audio streams.",
    model: "Unified single-source-of-truth WebSocket & REST state engine.",
    accuracy: "Sub-50ms real-time message delivery across connected web, mobile, and desktop clients.",
    features: [
      "WhatsApp-style circular status story rings & Telegram capsule tabs (All Chats, Personal, Channels, Groups)",
      "22px softly rounded squircle message bubbles with asymmetric corners and glowing audio waveform cards",
      "Unified CoreX-Server backend with JWT auth, rate limiting, Helmet security, and Redis pub/sub",
      "Zero-clutter Liquid Glass UI across Web and mobile viewports",
    ],
    challenges:
      "Keeping message state, read receipts, and media streams synchronized instantaneously across heterogeneous Web, Android, Linux, and Windows clients.",
    github: "https://github.com/MonuGurjar/CoreX",
    demo: "https://corex.voidcore.me",
  },
  "corex-android": {
    id: "corex-android",
    title: "CoreX Android — Native Kotlin Messaging Client",
    overview:
      "Native Kotlin Android client for the CoreX messaging ecosystem, delivering real-time chats, broadcast channels, and status stories on mobile.",
    problem:
      "Web wrappers on Android suffer from sluggish gesture handling, missed push notifications, and poor background socket resilience.",
    architecture:
      "Native Kotlin Android Client ↔ Firebase + CoreX-Server (Express / Socket.IO / PostgreSQL / Redis / S3).",
    dataset: "Encrypted chat threads, status stories, S3 media attachments, and push notification tokens.",
    model: "Event-driven Socket.IO mobile client with S3 presigned media uploads.",
    accuracy: "Seamless real-time sync with CoreX-Server across cellular and Wi-Fi transitions.",
    features: [
      "Native Kotlin UI matching CoreX Liquid Glass design language",
      "Real-time Socket.IO messaging, typing indicators, and broadcast channels",
      "Direct S3 presigned URL media and voice-note upload pipeline",
      "Push notifications and OTP verification integration",
    ],
    challenges:
      "Managing WebSocket reconnection lifecycles and background message delivery reliably under Android battery optimization constraints.",
    github: "https://github.com/MonuGurjar/CoreX",
    demo: "https://t.me/CoreX_By_VoidCore",
  },
  "corex-linux": {
    id: "corex-linux",
    title: "CoreX Linux — Native C + GTK+ 3.0 & WebKitGTK Client",
    overview:
      "Lightweight native Linux desktop application written in C using GTK+ 3.0 and WebKitGTK 4.1, compiled into a fast native binary with desktop launcher integration.",
    problem:
      "Electron-based messaging apps consume hundreds of megabytes of RAM and feel sluggish on Linux tiling and GNOME desktops.",
    architecture:
      "C Native Window Host (GTK+ 3.0 / WebKitGTK 4.1) ↔ Hardware-Accelerated Renderer ↔ CoreX-Server (REST + Socket.IO).",
    dataset: "Native desktop window state, `.desktop` launcher entry, and live WebSocket streams.",
    model: "Native C + GTK+ 3.0 / WebKitGTK 4.1 thin shell.",
    accuracy: "Minimal memory footprint with native hardware acceleration on Linux.",
    features: [
      "Written in C with GTK+ 3.0 and WebKitGTK 4.1 for native GNOME/Linux integration",
      "Simple Makefile build producing standalone native binary",
      "Hardware-accelerated rendering without heavy Electron runtime overhead",
      "Includes `.desktop` entry for native application launcher support",
    ],
    challenges:
      "Configuring WebKitGTK 4.1 hardware acceleration and clean native window lifecycle hooks across Linux display servers.",
    github: "https://github.com/MonuGurjar/CoreX",
  },
  "corex-windows": {
    id: "corex-windows",
    title: "CoreX Windows — Desktop Client & Unified Server",
    overview:
      "Windows desktop client backed by CoreX-Server—the TypeScript, Express, Socket.IO, Drizzle ORM, PostgreSQL, and Redis engine powering all CoreX platforms.",
    problem:
      "Cross-platform messaging requires a rock-solid, type-safe backend capable of handling concurrent WebSocket rooms, rate-limiting, and media storage.",
    architecture:
      "Windows Desktop Client ↔ CoreX-Server (Express, Socket.IO, Drizzle ORM, PostgreSQL, ioredis, AWS S3).",
    dataset: "User sessions, JWT tokens, message logs, and S3 media objects.",
    model: "TypeScript Express + Socket.IO + Drizzle ORM + Redis architecture.",
    accuracy: "Unified state consistency across Web, Android, Linux, and Windows.",
    features: [
      "Single-source-of-truth TypeScript backend (`CoreX-Server`) with Drizzle ORM & PostgreSQL",
      "Redis (`ioredis`) caching and Socket.IO real-time event broadcasting",
      "AWS S3 presigned URL media storage and bcrypt/JWT authentication",
      "Full Windows desktop client integration",
    ],
    challenges:
      "Designing a unified REST + WebSocket contract with strict rate limiting and schema safety for four distinct OS clients.",
    github: "https://github.com/MonuGurjar/CoreX-Server",
  },
  "void-search": {
    id: "void-search",
    title: "VOID Search (VoidCore) — Privacy-First Okapi BM25 Search Engine",
    overview:
      "A minimalist, zero-knowledge search engine built with React 19, TypeScript, Vite, Tailwind CSS v4, Vercel Serverless Functions, and Aiven OpenSearch.",
    problem:
      "Mainstream search engines monetize user telemetry, build persistent advertising dossiers, and route clicks through tracking redirects.",
    architecture:
      "React 19 + Vite Frontend ↔ Same-Origin Vercel Serverless Functions (TLS 1.3) ↔ Aiven OpenSearch Cluster (Okapi BM25).",
    dataset: "Indexed web documents weighted across title, keywords, description, headings, and body content.",
    model: "Multi-field boosted Okapi BM25 statistical relevance ranking (`title^3.5`, `keywords^2.5`, `description^2.0`, `headings^1.5`, `content^1.0`).",
    accuracy: "Zero client-side tracking with instant server-side BM25 ranked web & image results.",
    features: [
      "Zero-knowledge architecture: all OpenSearch queries execute server-side over TLS 1.3",
      "Multi-field boosted Okapi BM25 ranking for high-precision technical and web discovery",
      "Native phrase matching (`\"exact phrase\"`), domain filtering (`site:`), and term exclusions (`-term`)",
      "Sanitized `<mark>` excerpt highlighting with zero third-party trackers or redirect proxies",
    ],
    challenges:
      "Tuning multi-field BM25 boost weights and query operator parsing while keeping serverless cold-start latency minimal.",
    github: "https://github.com/MonuGurjar/search-engine",
    demo: "https://voidcore.me",
  },
  crawler: {
    id: "crawler",
    title: "VOID Crawler — Indexing Control Console & Gemini AI Enricher",
    overview:
      "Internal engineering control dashboard for the VOID Search infrastructure, completely decoupled from the public search interface.",
    problem:
      "Building a high-signal search index requires strict domain scoping, deep metadata extraction, and intelligent semantic tagging without exposing internal controls.",
    architecture:
      "React 19 + Vite Console ↔ Server-Side Gemini Flash Enrichment ↔ 8-Thread Python Worker Pool ↔ Supabase & OpenSearch Sync.",
    dataset: "URL scope profiles, Open Graph cards, H1–H3 hierarchies, canonical URLs, and AI-extracted entities.",
    model: "Google Gemini Flash multi-model rotation + 8-thread Python crawler worker pool.",
    accuracy: "Automated semantic enrichment with resilient model fallback and live scope validation.",
    features: [
      "5 built-in URL scope presets (Technical Docs, Research Papers, Deep Web, Quick Seed, Custom) with regex exclusions",
      "Live URL extraction harvesting canonicals, HTTP status/latency, Open Graph cards, and heading hierarchies",
      "Server-side Gemini Flash AI enrichment generating summaries, categories, named entities, and ranking weights",
      "8-thread worker pool telemetry and automated Supabase/OpenSearch storage sync",
    ],
    challenges:
      "Coordinating polite crawl rates, regex boundary enforcement, and resilient Gemini API fallback across concurrent worker threads.",
    github: "https://github.com/MonuGurjar/crawler",
    demo: "https://crawler-blond-rho.vercel.app",
  },
  acerx: {
    id: "acerx",
    title: "AcerX — Open-Source NitroSense Alternative for Linux",
    overview:
      "Unified hardware management suite tailored for Acer Nitro V 15 (ANV15-51 / ANV15-41) and Predator laptops running Linux, replacing Windows-only NitroSense.",
    problem:
      "Proprietary OEM tools like NitroSense and PredatorSense are Windows-only, leaving Linux users without fan curve control, power modes, or battery charge limits.",
    architecture:
      "Tauri v2 + React 19 UI (`acer-x`) ↔ Privileged Rust Hardware Daemon (`void-controld`) ↔ Linuwu-Sense ACPI/WMI Kernel Module (`sysfs`).",
    dataset: "Linux sysfs thermal nodes, fan RPM sensors, ACPI/WMI methods, and battery threshold registers.",
    model: "Memory-safe Rust daemon (`void-controld`) + Kernel `sysfs` / EC register control.",
    accuracy: "Zero-latency direct hardware telemetry and thermal profile switching.",
    features: [
      "Memory-safe privileged Rust hardware daemon (`void-controld`) with systemd service integration",
      "Cyberpunk Frosted Glassmorphism desktop interface built with Tauri v2 and React 19",
      "Granular custom fan curve profiles, real-time CPU/GPU thermals, and RPM telemetry",
      "Power mode switching (Quiet, Default, Performance, Turbo) and 80% battery charge limit",
    ],
    challenges:
      "Interfacing safely with ACPI/WMI kernel modules (`Linuwu-Sense`) from a privileged Rust daemon without risking thermal lockups.",
    github: "https://github.com/MonuGurjar/AcerX-Nitro-Sense",
  },
  "void-assistant": {
    id: "void-assistant",
    title: "VOID — Autonomous Local-First Linux AI Assistant",
    overview:
      "Privacy-first, local-first desktop AI assistant for Arch and Garuda Linux that executes terminal operations autonomously and surfaces live hardware telemetry.",
    problem:
      "Cloud AI assistants send private terminal commands and system logs off-machine and lack native integration with Arch/Garuda Linux tooling.",
    architecture:
      "Dark Glassmorphism UI (`#070B0E`) ↔ Streaming SSE Engine ↔ Local LLM (Ollama / vLLM) ↔ Autonomous Bash Execution (`terminal_execute`).",
    dataset: "Arch/Garuda command ontologies (`pacman`, `garuda-update`, `journalctl`, `inxi`), chat history, and live telemetry.",
    model: "Local LLMs via Ollama / vLLM with `<think>` reasoning accordion and repetition safeguards.",
    accuracy: "100% local execution with zero cloud telemetry and instant stream abort controls.",
    features: [
      "100% local & private inference via Ollama / vLLM with zero external telemetry",
      "Autonomous Bash execution (`terminal_execute`) with native Arch & Garuda resolvers",
      "Streaming SSE engine with `<think>` accordion parsing, `Esc` abort, and repetition safeguards",
      "3-column dark glassmorphism UI with persistent chat history and live hardware telemetry",
    ],
    challenges:
      "Preventing LLM token repetition loops and safeguarding autonomous Bash execution while keeping local streaming responsive.",
    github: "https://github.com/MonuGurjar/VOID-Linux-ai-assistant",
  },
  "medrussia-web": {
    id: "medrussia-web",
    title: "MedRussia Web — Sovereign Medical Education Portal",
    overview:
      "End-to-end digital platform helping Indian medical aspirants navigate NMC FMGL-compliant MBBS admissions in Russian Medical Universities.",
    problem:
      "Foreign medical education suffers from opaque agent markups, fragmented paperwork, and compliance risks against NMC FMGL Regulations 2021.",
    architecture:
      "React 19 + Vite + TypeScript + Recharts + Zod ↔ Supabase (PostgreSQL, Auth, Storage) ↔ Unified Admission Pipeline.",
    dataset: "38+ NMC-recognized Russian medical university dossiers, 6-year INR/RUB fee schedules, and KYC milestones.",
    model: "Schema-validated React 19 + Supabase relational data pipeline.",
    accuracy: "100% NMC FMGL-compliant fee transparency and 5-stage milestone tracking.",
    features: [
      "Detailed dossiers, tuition, hostel reviews, and NMC accreditation for 38+ Russian universities",
      "Transparent 6-year multi-currency (INR/RUB) financial planner with Recharts visualizations",
      "Automated 5-stage admission milestone and tamper-evident document vault",
      "Strict Zod schema validation and Supabase row-level security",
    ],
    challenges:
      "Modeling multi-currency 6-year tuition/living schedules and strict NMC regulatory checklists into a clean, transparent UX.",
    github: "https://github.com/MonuGurjar/MedRussia",
    demo: "https://medrussia.voidcore.me",
  },
  "medrussia-android": {
    id: "medrussia-android",
    title: "MedRussia Android — Kotlin & Jetpack Compose Client",
    overview:
      "Native Android application built with Kotlin 2.0+ and Jetpack Compose (Material 3) for Indian medical aspirants pursuing MBBS in Russia.",
    problem:
      "Students and parents need portable, real-time access to university comparisons, KYC document vaults, and admissions counseling on mobile.",
    architecture:
      "Kotlin 2.0+ / Jetpack Compose (Material 3) ↔ MVI / MVVM Clean Architecture (StateFlow) ↔ Supabase (PostgreSQL, Auth, Storage) + Gemini AI.",
    dataset: "University dossiers, INR/RUB budget calculations, KYC document status, and Gemini counseling prompts.",
    model: "Clean Architecture MVI/MVVM with Kotlin Coroutines, Coil Compose, and Gemini AI counselor.",
    accuracy: "Real-time admission milestone tracking synced with Supabase.",
    features: [
      "University Explorer covering 38+ top NMC-recognized Russian medical universities",
      "Dynamic 6-Year Budget Calculator with live INR/RUB currency conversions",
      "Real-time Admission & KYC Tracker (Form → Verification → Admission Letter → Invitation → Visa → Departure)",
      "Secure Document Vault, Supabase Auth, and Gemini AI Admissions Counselor for NEET cutoffs & visas",
    ],
    challenges:
      "Synchronizing multi-stage KYC document uploads and real-time admission status updates cleanly in Jetpack Compose.",
    github: "https://github.com/MonuGurjar/med-russia-android",
  },
  "placementai-web": {
    id: "placementai-web",
    title: "PlacementAI Web — Next.js 16 & Gemini 2.5 ATS Platform",
    overview:
      "Full-stack placement preparation platform powered by Next.js 16, React 19, Gemini 2.5 AI (`@google/genai`), and MongoDB persistence.",
    problem:
      "Students face opaque ATS resume rejections and lack structured, role-specific mock interview feedback before campus placements.",
    architecture:
      "Next.js 16 (App Router) + React 19 ↔ Google Gemini 2.5 AI SDK (`@google/genai`) ↔ MongoDB / Mongoose + bcryptjs.",
    dataset: "Uploaded `.pdf`/`.docx`/`.txt` resumes, company hiring roadmaps, STAR interview rubrics, and DSA problem sets.",
    model: "Gemini 2.5 AI for ATS scoring, missing keyword extraction, and STAR interview evaluation.",
    accuracy: "Instant role-specific ATS match scoring, bullet optimizations, and readiness analytics.",
    features: [
      "Drag-and-drop AI Resume & ATS Analyzer (`.pdf`, `.docx`, `.txt`) with keyword gap & bullet optimization",
      "Company-specific hiring roadmaps (Google, Amazon, Microsoft, Meta, TCS, Uber)",
      "AI Mock Interview Simulator evaluating technical accuracy, clarity, and STAR framework",
      "Interactive DSA Preparation Tracker, competitive programming stats, and MongoDB history persistence",
    ],
    challenges:
      "Extracting clean text from varied `.pdf` and `.docx` resume layouts and enforcing structured Gemini 2.5 scoring outputs.",
    github: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
    demo: "https://placement.voidcore.me",
  },
  "placementai-android": {
    id: "placementai-android",
    title: "PlacementAI Android — Kotlin & Voice AI Interview Client",
    overview:
      "Official native Android client for PlacementAI built with Kotlin 2.x, Jetpack Compose, Material 3, Room DB, and Android SpeechRecognizer.",
    problem:
      "Students preparing for placements need an offline-capable DSA tracker and voice-interactive mock interview practice directly on their phones.",
    architecture:
      "Kotlin 2.x / Jetpack Compose (Material 3) ↔ Clean Architecture (MVVM/MVI + StateFlow) ↔ Room DB + Retrofit 2 / OkHttp 4 + Gemini API.",
    dataset: "Offline DSA problem banks, company playbooks, voice interview transcripts, and PDF resume scans.",
    model: "Gemini API + Android `SpeechRecognizer` + Offline-first Room DB.",
    accuracy: "Real-time voice speech-to-text mock interviews and instant offline DSA tracking.",
    features: [
      "Native PDF ATS Resume Scanner using Android Document Picker (`GetContent`)",
      "Voice AI Mock Interview Room with Android `SpeechRecognizer`, live audio waveforms & STAR feedback",
      "Offline-first DSA Problem Tracker with difficulty filters, company tags & Room DB sync",
      "Company Playbooks and Readiness Dashboard with probability gauge and daily streaks",
    ],
    challenges:
      "Coordinating real-time `SpeechRecognizer` audio streams with responsive Compose waveform animations and offline Room DB caching.",
    github: "https://github.com/MonuGurjar/placement-ai-android",
  },
};

export const PRODUCTION_ENDPOINTS: ProductionEndpoint[] = [
  {
    name: "CoreX",
    domain: "corex.voidcore.me",
    service: "Cross-Platform Real-Time Messaging",
    url: "https://corex.voidcore.me",
    description:
      "WhatsApp + Telegram hybrid messaging ecosystem across Web, Android, Linux (GTK3/WebKitGTK), and Windows backed by Socket.IO, PostgreSQL, Redis & S3.",
    stack: ["React 18", "Kotlin", "C / GTK3", "Socket.IO", "PostgreSQL"],
    status: "ONLINE",
    statusColor: "text-[#00e639] border-[#00e639]/40 bg-[#00e639]/10",
  },
  {
    name: "VOID Search (VoidCore)",
    domain: "voidcore.me",
    service: "Privacy-First Okapi BM25 Search",
    url: "https://voidcore.me",
    description:
      "Zero-knowledge search engine powered by React 19, Vercel Serverless Functions, and Aiven OpenSearch with multi-field Okapi BM25 ranking.",
    stack: ["React 19", "TypeScript", "Tailwind v4", "OpenSearch BM25"],
    status: "ONLINE",
    statusColor: "text-[#00e639] border-[#00e639]/40 bg-[#00e639]/10",
  },
  {
    name: "VOID Crawler",
    domain: "crawler-blond-rho.vercel.app",
    service: "Indexing Console & Gemini AI Enricher",
    url: "https://crawler-blond-rho.vercel.app",
    description:
      "Decoupled crawler & indexing console with URL scope presets, deep metadata harvesting, Gemini Flash enrichment, and 8-thread worker telemetry.",
    stack: ["React 19", "Gemini Flash", "Python", "Supabase"],
    status: "ONLINE",
    statusColor: "text-[#00e639] border-[#00e639]/40 bg-[#00e639]/10",
  },
  {
    name: "MedRussia",
    domain: "medrussia.voidcore.me",
    service: "MBBS Admissions & Governance Portal",
    url: "https://medrussia.voidcore.me",
    description:
      "NMC FMGL-compliant platform for Indian medical aspirants across React 19 web and native Kotlin Jetpack Compose Android.",
    stack: ["React 19", "Kotlin", "Jetpack Compose", "Supabase"],
    status: "ONLINE",
    statusColor: "text-[#00e639] border-[#00e639]/40 bg-[#00e639]/10",
  },
  {
    name: "PlacementAI",
    domain: "placement.voidcore.me",
    service: "Gemini 2.5 ATS & Interview Platform",
    url: "https://placement.voidcore.me",
    description:
      "Real-time PDF/DOCX/TXT ATS resume scoring, company roadmaps, and AI mock interviews across Next.js 16 web and Kotlin Android.",
    stack: ["Next.js 16", "Gemini 2.5 AI", "Kotlin", "MongoDB"],
    status: "DEPLOYED",
    statusColor: "text-[#7df4ff] border-[#7df4ff]/40 bg-[#7df4ff]/10",
  },
  {
    name: "AcerX-Nitro-Sense",
    domain: "github.com/AcerX-Nitro-Sense",
    service: "Linux Hardware Management Suite",
    url: "https://github.com/MonuGurjar/AcerX-Nitro-Sense",
    description:
      "Open-source NitroSense alternative for Linux combining Linuwu-Sense kernel module, Rust daemon (void-controld), and Tauri v2 + React 19 UI.",
    stack: ["Rust", "Tauri v2", "React 19", "Linuwu-Sense"],
    status: "SHIPPED",
    statusColor: "text-[#7df4ff] border-[#7df4ff]/40 bg-[#7df4ff]/10",
  },
];

export const WORKSTATION_SPECS: WorkstationSpec[] = [
  {
    label: "Host Machine",
    value: "Acer Nitro V 15 (ANV15-51)",
    detail: "Custom fan & EC thermal curve mapping via AcerX & Linuwu-Sense",
    color: "text-[#00e639]",
  },
  {
    label: "Operating System",
    value: "Arch / Garuda Linux",
    detail: "Kernel 6.8+ Zen / Custom Kernel Tooling & cgroups",
    color: "text-[#7df4ff]",
  },
  {
    label: "Kernel Subsystems",
    value: "sysfs • EC • V4L2 • ACPI WMI",
    detail: "Direct register writes, zero-copy video buffer negotiation",
    color: "text-[#e5e2e1]",
  },
  {
    label: "Core Toolchains",
    value: "Rust (cargo) • Python • Kotlin • C",
    detail: "Tauri v2, GTK+ 3.0, Android Studio, Next.js 16 / React 19",
    color: "text-[#00e639]",
  },
  {
    label: "Edge Network",
    value: "voidcore.me Domain Mesh",
    detail: "Aiven OpenSearch, Supabase, Vercel Edge Serverless, TLS 1.3",
    color: "text-[#7df4ff]",
  },
];

export const AI_MODELS: AIModelStatus[] = [
  {
    name: "Gemini 2.5 AI",
    specs: "PlacementAI ATS Scoring & Mock Interviews",
    status: "ACTIVE",
    statusColor: "text-primary-fixed-dim border-primary-fixed-dim",
  },
  {
    name: "Gemini Flash Enricher",
    specs: "VOID Crawler Metadata & Entity Extraction",
    status: "ACTIVE",
    statusColor: "text-primary-fixed-dim border-primary-fixed-dim",
  },
  {
    name: "Ollama / vLLM Local",
    specs: "VOID Linux AI Assistant Autonomous Bash Engine",
    status: "RUNNING",
    statusColor: "text-secondary-fixed border-secondary-fixed",
  },
  {
    name: "OpenSearch BM25",
    specs: "VoidCore Multi-Field Statistical Search Ranker",
    status: "ACTIVE",
    statusColor: "text-primary-fixed-dim border-primary-fixed-dim",
  },
  {
    name: "void-controld (Rust)",
    specs: "AcerX Privileged Linux Hardware Daemon",
    status: "LOADED",
    statusColor: "text-secondary-fixed border-secondary-fixed",
  },
];

export const COMMANDS: Record<string, string> = {
  help: "Available commands: help, whoami, profile, skills, projects, endpoints, stack, uptime, architecture, models, github, contact, clear",
  whoami:
    "Unknown Kernel (Monu Gurjar) - Software Engineer | Autonomous AI & Systems Architect | Linux & Hardware Systems Builder.\nTagline: Building complete products, platforms and developer tools. Systems, not just apps.",
  profile: `NAME        : Unknown Kernel (Monu Gurjar)
ROLE        : Software Engineer
FOCUS       : Autonomous AI • Cross-Platform Ecosystems • Linux Systems
ENVIRONMENT : Linux (Arch / Garuda / Custom Kernel Tooling)
BUILDING    : CoreX • VoidCore Search • VOID Crawler • AcerX • VOID Assistant • MedRussia • PlacementAI
APPROACH    : Build → Break → Understand Internals → Optimize → Ship`,
  skills: `LANGUAGES   : Python, Rust, C, Kotlin, TypeScript, JavaScript, Bash
SYSTEMS     : Linux Kernel (sysfs, Linuwu-Sense, EC/WMI), GTK+ 3.0, Tauri v2, Arch/Garuda
AI & ML     : Gemini 2.5 AI, Gemini Flash, Ollama / vLLM, Okapi BM25, PyTorch
FULL-STACK  : Next.js 16, React 19, Tailwind CSS, Native Android (Kotlin/Compose), Socket.IO, PostgreSQL, MongoDB`,
  projects: `Loading ecosystems from ./projects...
💬 CoreX (Web, Android, Linux, Windows):
  ├─ web       : React 18 + Vite Liquid Glass Messaging [https://corex.voidcore.me]
  ├─ android   : Native Kotlin Messaging Client [APK: https://t.me/CoreX_By_VoidCore]
  ├─ linux     : Native C + GTK+ 3.0 & WebKitGTK 4.1 Desktop Binary
  └─ windows   : Windows Desktop Client + CoreX-Server (Socket.IO / Drizzle / PostgreSQL / Redis)
🔍 VoidCore (Search Engine & Crawler):
  ├─ search-engine : Privacy-first React 19 + Aiven OpenSearch Okapi BM25 Search [https://voidcore.me]
  └─ crawler       : Indexing Console, Gemini Flash Enricher & 8-Thread Worker Pool [https://crawler-blond-rho.vercel.app]
💻 AcerX-Nitro-Sense:
  └─ acerx     : Open-source NitroSense for Linux (Tauri v2 + Rust daemon + Linuwu-Sense)
🤖 VOID Linux AI Assistant:
  └─ void-ai   : Local-first Ollama/vLLM Autonomous Bash Assistant for Arch & Garuda
🏥 MedRussia (Web, Android):
  ├─ web       : React 19 + Supabase MBBS Admissions Portal [https://medrussia.voidcore.me]
  └─ android   : Native Kotlin 2.0 + Jetpack Compose App
🚀 PlacementAI (Web, Android):
  ├─ web       : Next.js 16 + Gemini 2.5 ATS & Mock Interview Platform
  └─ android   : Native Kotlin 2.x + SpeechRecognizer Voice AI Interview App`,
  endpoints: `Verified Live Production Endpoints:
- https://corex.voidcore.me                                     [ONLINE]  : CoreX Messaging Platform
- https://voidcore.me                                           [ONLINE]  : VOID Search Engine (OpenSearch BM25)
- https://crawler-blond-rho.vercel.app                          [ONLINE]  : VOID Crawler & Indexing Console
- https://medrussia.voidcore.me                                 [ONLINE]  : MedRussia Admissions Portal
- https://placement.voidcore.me                                 [ONLINE]  : PlacementAI Web Platform
- https://portfolio.voidcore.me                                 [ONLINE]  : Unknown Kernel Portfolio
- https://t.me/CoreX_By_VoidCore                                [APK]     : CoreX Android APK Channel
- https://github.com/MonuGurjar/med-russia-android              [APK]     : MedRussia Android APK Repo
- https://github.com/MonuGurjar/placement-ai-android            [APK]     : PlacementAI Android APK Repo
- https://github.com/MonuGurjar/AcerX-Nitro-Sense               [SHIPPED] : AcerX Linux Hardware Suite
- https://github.com/MonuGurjar/VOID-Linux-ai-assistant         [SHIPPED] : VOID Linux AI Assistant`,
  stack: `╔══════════════════════════════════════════════════════════════╗
║                        TECH STACK                            ║
╠══════════════════════════════════════════════════════════════╣
║  🐧 Linux / Sysfs / GTK3   ██████══════════════════  [92%]   ║
║  🦀 Rust + Tauri v2        ████████████████████      [85%]   ║
║  🐍 Python (AI / Workers)  ████████████████████████  [95%]   ║
║  🟦 TypeScript / Next.js   ████████████████████████  [90%]   ║
║  🟪 Kotlin (Compose)       ████████████████████      [88%]   ║
║  🔵 C (Systems / GTK3)     ██████████████            [75%]   ║
║  🐚 Bash / Shell Scripting █████████████████         [88%]   ║
╚══════════════════════════════════════════════════════════════╝`,
  uptime: `SYSTEM STATUS: BUILDING & SHIPPING
────────────────────────────────────────────
  CROSS-PLATFORM (COREX)     [██████████████████░]  ACTIVE
  SEARCH & CRAWLER (VOID)    [██████████████████░]  ACTIVE
  LINUX & HARDWARE (ACERX)   [██████████████████░]  ACTIVE
  ANDROID NATIVE (KOTLIN)    [██████████████████░]  ACTIVE
  AI PLATFORMS (GEMINI/LLM)  [██████████████████░]  ACTIVE`,
  resume: "Accessing secure filesystem...\n[STATUS] Direct download via terminal disabled. Connect via Contact Channel.",
  github: "Redirecting to https://github.com/MonuGurjar...",
  contact: "GitHub: https://github.com/MonuGurjar\nChannel: contact@example.com",
  architecture:
    "Multi-Platform: React 19 / Next.js 16 / Kotlin Compose / C GTK3 -> Express / Socket.IO / Vercel Edge -> Gemini 2.5 & Local LLMs / OpenSearch BM25 / Rust Daemons -> PostgreSQL / MongoDB / Redis / S3",
  models: `Active AI & Search Pipelines:
- Gemini 2.5 AI         : PlacementAI ATS scoring & mock interviews (ACTIVE)
- Gemini Flash Enricher : VOID Crawler metadata & entity extraction (ACTIVE)
- Ollama / vLLM Local   : VOID Linux AI Assistant autonomous execution (RUNNING)
- OpenSearch Okapi BM25 : VoidCore privacy-first statistical ranking (ACTIVE)`,
  clear: "CLEAR",

  // Easter Eggs
  "sudo rm -rf /": "Nice try :) Kernel protection active.",
  "cat /etc/profile": `NAME        : Unknown Kernel (Monu Gurjar)
ROLE        : Software Engineer
FOCUS       : Autonomous AI • Cross-Platform Ecosystems • Linux Systems
ENVIRONMENT : Linux (Arch / Garuda / Custom Kernel Tooling)
BUILDING    : CoreX • VoidCore Search • VOID Crawler • AcerX • VOID Assistant • MedRussia • PlacementAI
APPROACH    : Build → Break → Understand Internals → Optimize → Ship`,
  "hack nasa": "Access denied. Target unreachable from user space.",
  coffee: "☕ Dispensing virtual caffeine... Kernel operational.",
};

export const LOG_MESSAGES = [
  "CoreX: Socket.IO & Redis synced across Web, Android, Linux & Windows.",
  "VoidCore: Aiven OpenSearch Okapi BM25 query latency 18ms.",
  "VOID Crawler: 8-thread worker pool & Gemini Flash enricher active.",
  "AcerX: void-controld Rust daemon polling Linuwu-Sense sysfs...",
  "VOID Assistant: Local Ollama/vLLM SSE stream engine ready.",
  "MedRussia: React 19 web & Kotlin Compose Android synced via Supabase.",
  "PlacementAI: Gemini 2.5 ATS analyzer & SpeechRecognizer room online.",
  "Telemetry: Real-time fan curve and thermal states optimal.",
];
