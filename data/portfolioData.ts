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
  portfolio: "https://monugurjar.vercel.app",
  linkedin: "https://linkedin.com/in/m0nugurjar",
  email: "contact@example.com",
};

export const PROJECTS: Project[] = [
  {
    id: "void",
    name: "VOID Ecosystem",
    title: "VOID — Autonomous Linux AI & Aesthetic Computing",
    tagline: "Autonomous desktop computing, local natural language system execution, and atmospheric 3D visual environments.",
    category: "[Autonomous AI / 3D Search / Linux]",
    status: "ACTIVE",
    tags: ["Autonomous AI", "Linux sysfs", "Three.js / WebGL", "D-Bus", "Arch / Garuda"],
    githubUrl: "https://github.com/MonuGurjar/VOID-Linux-ai-assistant",
    demoUrl: "https://voidcore.me",
    caseStudyId: "void-assistant",
    items: [
      {
        id: "void-assistant",
        name: "VOID Linux AI Assistant",
        tabLabel: "void ai assistant",
        title: "VOID Linux AI Assistant — Autonomous Desktop AI Engine",
        tagline: "Privacy-first, local-first intelligent assistant bringing natural language command execution, system control, and hardware telemetry to Linux.",
        category: "[Autonomous AI / Linux Systems]",
        status: "ACTIVE",
        tags: ["Local LLMs", "Linux sysfs", "D-Bus IPC", "Arch / Garuda", "Autonomous Agent"],
        githubUrl: "https://github.com/MonuGurjar/VOID-Linux-ai-assistant",
        caseStudyId: "void-assistant",
      },
      {
        id: "void-core",
        name: "VOID",
        tabLabel: "void",
        title: "VOID — Ecosystem Core Architecture & Engine",
        tagline: "The core engineering foundation connecting developer workflows, Linux internals, telemetry daemons, and AI agent coordination.",
        category: "[Ecosystem Architecture / Systems]",
        status: "ACTIVE",
        tags: ["Systems Architecture", "Linux Internals", "Telemetry Daemons", "IPC Message Bus"],
        githubUrl: "https://github.com/MonuGurjar/VOID",
        caseStudyId: "void-core",
      },
      {
        id: "void-search",
        name: "VOID Search Engine",
        tabLabel: "void search engine",
        title: "VOID Search Engine — Atmospheric Minimalist 3D Search",
        tagline: "A private, minimalist search frontend featuring a living 3D icy landscape, floating celestial sphere, and smooth GPU parallax.",
        category: "[3D Living Landscape / GPU Parallax]",
        status: "ACTIVE",
        tags: ["Three.js / WebGL", "GPU Parallax", "Minimalist Search", "3D Landscape"],
        githubUrl: "https://github.com/MonuGurjar/search-engine",
        demoUrl: "https://voidcore.me",
        caseStudyId: "void-search",
      },
    ],
  },
  {
    id: "acerx",
    name: "AcerX-Nitro-Sense",
    title: "AcerX — Linux Hardware Management Suite",
    tagline: "Open-source NitroSense suite for Linux. Granular fan curves, EC & sysfs power modes, and 80% charge limit.",
    category: "[Linux sysfs / EC / WMI]",
    status: "ACTIVE",
    tags: ["Linux sysfs", "Embedded Controller", "WMI", "TypeScript"],
    githubUrl: "https://github.com/MonuGurjar/AcerX-Nitro-Sense",
    demoUrl: "https://github.com/MonuGurjar/AcerX-Nitro-Sense",
    caseStudyId: "acerx",
  },
  {
    id: "medrussia",
    name: "MedRussia Ecosystem",
    title: "MedRussia — Multi-Platform Medical Ecosystem",
    tagline: "End-to-end multi-client platform spanning responsive Next.js web client, native Kotlin Android app, and centralized data layer.",
    category: "[Web + Native Mobile + Central DB]",
    status: "ACTIVE",
    tags: ["Next.js", "Native Kotlin Android", "PostgreSQL", "REST API", "Central DB"],
    githubUrl: "https://github.com/MonuGurjar/MedRussia",
    demoUrl: "https://medrussia.voidcore.me",
    caseStudyId: "medrussia-web",
    items: [
      {
        id: "medrussia-web",
        name: "MedRussia Web Client",
        tabLabel: "medrussia-web",
        title: "MedRussia Web Client — Responsive Healthcare Platform",
        tagline: "Responsive client platform serving medical students and healthcare resources with curriculum search, admissions, and portals.",
        category: "[Next.js / TypeScript / Web Client]",
        status: "ACTIVE",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Healthcare Portal"],
        githubUrl: "https://github.com/MonuGurjar/MedRussia",
        demoUrl: "https://medrussia.voidcore.me",
        caseStudyId: "medrussia-web",
      },
      {
        id: "medrussia-android",
        name: "MedRussia Native Android",
        tabLabel: "medrussia-android",
        title: "MedRussia Native Android — Kotlin & Offline Sync",
        tagline: "Native Kotlin mobile client for seamless on-the-go offline/online access with local SQLite cache synchronization.",
        category: "[Kotlin / Jetpack Compose / Android]",
        status: "ACTIVE",
        tags: ["Kotlin", "Jetpack Compose", "Android SDK", "Offline Cache"],
        githubUrl: "https://github.com/MonuGurjar/med-russia-android",
        caseStudyId: "medrussia-android",
      },
      {
        id: "medrussia-doc",
        name: "MedRussia Documentation",
        tabLabel: "medrussia-doc",
        title: "MedRussia Documentation — Central Data Layer & Architecture",
        tagline: "System architecture, centralized secure database layer, endpoint definitions, and developer guides for the ecosystem.",
        category: "[Data Layer / API Specs / Docs]",
        status: "ACTIVE",
        tags: ["PostgreSQL", "Database Schemas", "System Architecture", "API Documentation"],
        githubUrl: "https://github.com/MonuGurjar/MedRussia-Documentation",
        caseStudyId: "medrussia-doc",
      },
    ],
  },
  {
    id: "placementai",
    name: "PlacementAI Ecosystem",
    title: "PlacementAI — AI Career & Placement Ecosystem",
    tagline: "Gemini 2.5 AI ATS resume scoring (.pdf/.docx), interactive technical mock interviews, web platform & Kotlin Android client.",
    category: "[Gemini 2.5 / Next.js / Kotlin]",
    status: "ACTIVE",
    tags: ["Gemini 2.5 AI", "ATS Parser", "Next.js", "Kotlin Android", "MongoDB"],
    githubUrl: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
    demoUrl: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
    caseStudyId: "placementai-platform",
    items: [
      {
        id: "placementai-platform",
        name: "PlacementAI Platform",
        tabLabel: "placement ai",
        title: "PlacementAI Platform — AI Career & Placement Ecosystem",
        tagline: "AI-powered career & placement preparation ecosystem featuring real-time ATS resume scoring, technical mock interviews & roadmaps.",
        category: "[Gemini 2.5 AI / Career Ecosystem]",
        status: "ACTIVE",
        tags: ["Gemini 2.5 AI", "ATS Parser", "Full-Stack Ecosystem"],
        githubUrl: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
        caseStudyId: "placementai-platform",
      },
      {
        id: "placementai-web",
        name: "PlacementAI Web App",
        tabLabel: "web",
        title: "PlacementAI Web App — Next.js & Gemini 2.5 ATS Scoring",
        tagline: "Next.js web portal with drag-and-drop PDF/DOCX ATS scoring, interactive AI mock interviews, and MongoDB persistence.",
        category: "[Next.js / Gemini 2.5 API / Web]",
        status: "ACTIVE",
        tags: ["Next.js", "React", "Gemini 2.5", "ATS Scoring", "MongoDB"],
        githubUrl: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
        caseStudyId: "placementai-web",
      },
      {
        id: "placementai-android",
        name: "PlacementAI Native Android App",
        tabLabel: "android",
        title: "PlacementAI Native Android App — Kotlin Mobile Prep",
        tagline: "Native Kotlin mobile client enabling instant mobile resume upload, real-time ATS scoring, and interview prep on the go.",
        category: "[Kotlin / Native Android SDK]",
        status: "ACTIVE",
        tags: ["Kotlin", "Android SDK", "Mobile ATS", "REST Client"],
        githubUrl: "https://github.com/MonuGurjar/placement-ai-android",
        caseStudyId: "placementai-android",
      },
      {
        id: "placementai-doc",
        name: "PlacementAI Documentation",
        tabLabel: "doc",
        title: "PlacementAI Documentation — System Architecture & Pipelines",
        tagline: "ATS parsing pipeline specifications, prompt engineering schemas, and multi-client database integration architecture.",
        category: "[System Architecture / AI Pipeline / Docs]",
        status: "ACTIVE",
        tags: ["System Architecture", "Prompt Engineering", "Pipelines", "Documentation"],
        githubUrl: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
        caseStudyId: "placementai-doc",
      },
    ],
  },
];

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "void-assistant": {
    id: "void-assistant",
    title: "VOID Linux AI Assistant — Autonomous Desktop AI Engine",
    overview: "Privacy-first, local-first intelligent assistant bringing natural language command execution, system control, and hardware telemetry to Linux.",
    problem: "System administration and Linux hardware control require memorizing obscure CLI flags; existing cloud assistants send private terminal telemetry off-machine.",
    architecture: "Local LLM Intent Engine ↔ Linux sysfs / D-Bus / Shell Execution Context ↔ Native System Telemetry.",
    dataset: "Linux command execution ontologies, system telemetry nodes, custom desktop interaction workflows.",
    model: "Local LLM & Natural Language Intent Engine.",
    accuracy: "Sub-millisecond local command translation and execution.",
    features: [
      "Privacy-first, local-first natural language command execution",
      "Real-time Arch & Garuda Linux system control and hardware telemetry",
      "Sandboxed execution boundaries with autonomous error recovery",
      "Deep integration with Linux terminal and hardware subsystems",
    ],
    challenges: "Safeguarding the host OS from destructive AI-generated bash commands while delivering instantaneous local response times.",
    github: "https://github.com/MonuGurjar/VOID-Linux-ai-assistant",
  },
  "void-search": {
    id: "void-search",
    title: "VOID Search Engine — 3D Living Landscape",
    overview: "A private, minimalist search frontend featuring a living 3D icy landscape, floating celestial sphere, and smooth GPU parallax.",
    problem: "Mainstream search engines are cluttered with invasive tracking scripts, ads, and lifeless interfaces devoid of aesthetic immersion.",
    architecture: "Three.js / WebGL Living Shaders ↔ GPU Parallax Matrix ↔ Privacy-Preserving Search API ↔ Next.js.",
    dataset: "Custom GLSL procedural terrain shaders, celestial sphere geometry, privacy-filtered search index.",
    model: "GLSL Shader & GPU Parallax Pipeline.",
    accuracy: "Fluid 60 FPS real-time WebGL rendering across mobile & desktop.",
    features: [
      "Atmospheric living 3D icy landscape with real-time lighting",
      "Floating celestial sphere with smooth GPU parallax tracking",
      "Zero-tracking, privacy-first search querying experience",
      "Ultra-clean, minimalist typographic HUD",
    ],
    challenges: "Optimizing procedural GLSL shaders and GPU parallax computations to render smoothly across low-power mobile GPUs without battery drain.",
    github: "https://github.com/MonuGurjar/search-engine",
    demo: "https://voidcore.me",
  },
  "void-core": {
    id: "void-core",
    title: "VOID Core — Ecosystem Architecture",
    overview: "The core engineering foundation connecting developer workflows, Linux internals, telemetry daemons, and AI agent coordination.",
    problem: "Connecting diverse developer workflows, Linux subsystems, and local AI agent runtimes requires a robust, unified engineering backbone.",
    architecture: "Daemon Event Loop ↔ IPC / Sockets ↔ Linux Kernel sysfs / Hardware Telemetry ↔ AI Workflow Dispatcher.",
    dataset: "Ecosystem configuration schemas, IPC protocol specs, developer workflow graphs.",
    model: "Event-driven modular architecture.",
    accuracy: "Zero-overhead background daemon footprint.",
    features: [
      "Core engineering foundation for autonomous desktop computing",
      "Modular plugin & daemon architecture for Linux workflows",
      "Unified hardware telemetry and IPC message bus",
      "Developer-first extensibility and system monitoring",
    ],
    challenges: "Designing a lightweight, zero-latency IPC message bus between user space desktop interfaces and background Linux telemetry daemons.",
    github: "https://github.com/MonuGurjar/VOID",
  },
  acerx: {
    id: "acerx",
    title: "AcerX — Linux Hardware Management Suite",
    overview: "Open-source NitroSense alternative tailored for Acer Nitro V 15 & Predator laptops running Linux, providing low-level hardware telemetry and granular thermal control.",
    problem: "OEM laptop software (like NitroSense) is strictly proprietary to Windows, leaving Linux users without fan curve control, power profile switching, or battery longevity safeguards.",
    architecture: "Linux Kernel Driver & sysfs / WMI Interface ↔ Embedded Controller (EC) I/O ↔ TypeScript / High-Performance Desktop UI.",
    dataset: "Direct hardware registers, ACPI DSDT/SSDT tables, sysfs telemetry nodes.",
    model: "Direct Kernel sysfs / EC Register Mapping.",
    accuracy: "Zero-latency direct hardware manipulation.",
    features: [
      "Direct kernel sysfs and embedded controller (EC) register control",
      "Granular custom fan curve profiles & real-time RPM/thermal sensors",
      "Instant switching between Quiet, Default, Performance, and Turbo modes",
      "Configurable 80% battery charging threshold to preserve cell health",
      "Modern, intuitive desktop interface for Linux power users",
    ],
    challenges: "Reverse-engineering proprietary ACPI/WMI methods and writing safe kernel/EC register values without causing ACPI thermal lockups or kernel panics.",
    github: "https://github.com/MonuGurjar/AcerX-Nitro-Sense",
    demo: "https://github.com/MonuGurjar/AcerX-Nitro-Sense",
  },
  medrussia: {
    id: "medrussia",
    title: "MedRussia — Multi-Platform Medical Product Ecosystem",
    overview: "End-to-end multi-client platform serving medical students and healthcare resources across responsive web and native Android clients backed by a central source of truth.",
    problem: "Medical students studying abroad lack a single synchronized platform for verified educational resources, admissions guidance, and institutional catalogs with offline capability.",
    architecture: "Web Client (Next.js) + Native Android App (Kotlin) ↔ Central Data Layer & Schemas ↔ PostgreSQL / Microservices.",
    dataset: "Medical curriculum data, university accreditation databases, student admission pipelines.",
    model: "Relational data pipelines & search indexing.",
    accuracy: "99.9% uptime with offline SQLite local caching on mobile.",
    features: [
      "Next.js web client with responsive multi-tier navigation",
      "Native Kotlin Android mobile app with seamless offline/online caching",
      "Centralized source-of-truth database layer and automated schema migrations",
      "Comprehensive developer documentation & system architecture blueprints",
    ],
    challenges: "Ensuring continuous state and data synchronization between native Kotlin mobile clients and Next.js web instances while upholding strict data privacy standards.",
    github: "https://github.com/MonuGurjar/MedRussia",
    demo: "https://medrussia.voidcore.me",
  },
  "medrussia-web": {
    id: "medrussia-web",
    title: "MedRussia Web Client — Responsive Healthcare Platform",
    overview: "Production Next.js client serving healthcare resources, curriculum lookup, and admissions guidance with fast server-side rendering.",
    problem: "Students and faculty needed high-speed web access across low-bandwidth international network routes.",
    architecture: "Next.js App Router ↔ TypeScript ↔ Tailwind CSS ↔ REST API ↔ PostgreSQL.",
    dataset: "Medical school registries, academic curricula, clinical licensing requirements.",
    model: "Server-side rendering with edge caching.",
    accuracy: "100% responsive across desktop, tablet, and mobile browsers.",
    features: [
      "High-performance Next.js web application with optimized image and asset delivery",
      "Dynamic curriculum explorer and university admission pipelines",
      "Verified medical study material directories with instant search filtering",
      "Centralized authentication with role-based dashboard access",
    ],
    challenges: "Optimizing bundle size and client-side data fetching for international students accessing the platform on mobile networks.",
    github: "https://github.com/MonuGurjar/MedRussia",
    demo: "https://medrussia.voidcore.me",
  },
  "medrussia-android": {
    id: "medrussia-android",
    title: "MedRussia Native Android — Kotlin & Offline Sync",
    overview: "Native Android application built with Kotlin and Jetpack Compose, delivering seamless on-the-go offline and online access to medical resources.",
    problem: "Medical students in clinical settings often face poor connectivity and need instant offline access to critical handbooks and notes.",
    architecture: "Native Kotlin ↔ Jetpack Compose ↔ Room SQLite Cache ↔ Retrofit REST Client ↔ Central DB.",
    dataset: "Cached medical textbooks, clinical references, offline student notes.",
    model: "Offline-first Room database synchronization pipeline.",
    accuracy: "Zero-latency offline document browsing with automatic delta syncing.",
    features: [
      "Modern Jetpack Compose UI following Material Design guidelines",
      "Full offline caching with Room SQLite database for clinical reference material",
      "Background data synchronization worker daemons using Android WorkManager",
      "Biometric authentication and secure local credential storage",
    ],
    challenges: "Handling bidirectional delta syncing between Room DB and PostgreSQL without race conditions when network connectivity is restored.",
    github: "https://github.com/MonuGurjar/med-russia-android",
    demo: "https://github.com/MonuGurjar/med-russia-android",
  },
  "medrussia-doc": {
    id: "medrussia-doc",
    title: "MedRussia Documentation — Central Data Layer & Architecture",
    overview: "Ecosystem architectural blueprints, unified database schemas (PostgreSQL), RESTful API specifications, and developer guides.",
    problem: "Multi-client systems experience schema drift and endpoint inconsistencies without authoritative architecture documentation and centralized migrations.",
    architecture: "PostgreSQL Database Layer ↔ OpenAPI 3.0 Specifications ↔ Architecture Blueprint Daemons.",
    dataset: "Relational entity diagrams, migration histories, OpenAPI endpoints, access policies.",
    model: "Centralized relational data modeling & schema validation.",
    accuracy: "100% endpoint coverage with strict schema contract enforcement.",
    features: [
      "Central source of truth connecting Web, Android, and service workers",
      "Declarative database schema definitions and automated migration scripts",
      "Comprehensive REST API documentation with sample request/response payloads",
      "Security audit guidelines, role permissions, and deployment topology specs",
    ],
    challenges: "Designing clean normalized relational schemas that serve both web dashboards and offline mobile SQLite queries efficiently.",
    github: "https://github.com/MonuGurjar/MedRussia-Documentation",
  },
  placementai: {
    id: "placementai",
    title: "PlacementAI — AI-Powered Career & Placement Ecosystem",
    overview: "Comprehensive placement preparation ecosystem leveraging Gemini 2.5 AI for real-time ATS resume scoring, interactive mock interviews, and personalized career roadmaps.",
    problem: "Job seekers face high ATS rejection rates due to obscure parser criteria and lack accessible real-time technical mock interviews with actionable feedback.",
    architecture: "Next.js Frontend + Native Kotlin Android App ↔ Gemini 2.5 AI Engine ↔ ATS Document Parsing Pipeline (.pdf / .docx) ↔ MongoDB.",
    dataset: "10,000+ industry job descriptions, ATS scoring rubrics, technical interview ontologies.",
    model: "Gemini 2.5 AI with structured prompt engineering & custom document tokenizers.",
    accuracy: "Deterministic scoring correlation with industry ATS parsers.",
    features: [
      "Drag-and-drop real-time ATS resume scoring for PDF and DOCX files",
      "Dynamic AI-driven technical mock interviews with instantaneous feedback",
      "Personalized skill gap roadmaps based on targeted job descriptions",
      "Native Android Kotlin application for mobile scoring and practice on the go",
      "Secure persistent storage and history tracking with MongoDB",
    ],
    challenges: "Building robust multi-format document parsing (.pdf, .docx) that extracts tabular text accurately and engineering strict prompts for deterministic scoring evaluations.",
    github: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
    demo: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
  },
  "placementai-platform": {
    id: "placementai-platform",
    title: "PlacementAI Platform — AI Career & Placement Ecosystem",
    overview: "Complete career enablement platform orchestrating resume scoring, interactive AI technical mock interviews, and custom roadmaps across Web and Native Android.",
    problem: "Graduates and engineers lack automated diagnostic tools to evaluate resume formatting against modern ATS filters before submitting applications.",
    architecture: "Full Ecosystem Architecture: Web + Android ↔ Gemini 2.5 Gateway ↔ Resume Tokenizer ↔ MongoDB.",
    dataset: "Technical hiring benchmarks, resume rubrics, coding interview question banks.",
    model: "Multi-client platform architecture with unified Gemini 2.5 backend.",
    accuracy: "Comprehensive diagnostic reports in under 3 seconds.",
    features: [
      "Complete cross-platform placement preparation ecosystem",
      "Centralized profile and interview history synchronization across web and mobile",
      "Gemini 2.5 AI fine-tuned evaluation logic for strict technical assessments",
      "Targeted learning roadmaps and curated question practice environments",
    ],
    challenges: "Unifying mobile and desktop assessment state while ensuring real-time response generation with low latency.",
    github: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
    demo: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
  },
  "placementai-web": {
    id: "placementai-web",
    title: "PlacementAI Web App — Next.js & Gemini 2.5 ATS Scoring",
    overview: "Responsive Next.js web application featuring drag-and-drop resume parsing (.pdf, .docx), real-time ATS match scoring, and conversational AI mock interviews.",
    problem: "Web-based PDF/DOCX parsing often mangles multi-column resumes, resulting in inaccurate keyword extraction.",
    architecture: "Next.js App Router ↔ React ↔ Gemini 2.5 API ↔ Document Tokenizer ↔ MongoDB.",
    dataset: "Standard resume templates, ATS parsing matrices, industry job requirements.",
    model: "Gemini 2.5 AI with schema-enforced JSON evaluation outputs.",
    accuracy: "Accurate multi-column resume text extraction and ATS scoring.",
    features: [
      "Drag-and-drop file upload supporting PDF and DOCX documents",
      "Visual ATS score breakdown: formatting, keywords, experience, and impact metrics",
      "Interactive audio/text technical mock interview interface powered by Gemini 2.5",
      "Personalized improvement suggestions with side-by-side resume diffing",
    ],
    challenges: "Handling diverse document encodings and generating structured JSON evaluations reliably without LLM hallucination.",
    github: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
    demo: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
  },
  "placementai-android": {
    id: "placementai-android",
    title: "PlacementAI Native Android App — Kotlin Mobile Prep",
    overview: "Native Android application built with Kotlin providing students with on-the-go ATS resume uploads, quick scoring audits, and mobile interview practice.",
    problem: "Students frequently review applications and receive recruiter calls on mobile devices where desktop web tools are cumbersome.",
    architecture: "Native Kotlin ↔ Android Storage Access Framework ↔ Gemini AI API ↔ Retrofit ↔ Room DB.",
    dataset: "Mobile-optimized interview cards, offline rubric cache, resume metadata.",
    model: "Native Android client architecture with cloud AI integration.",
    accuracy: "Instant mobile document picking and streaming interview feedback.",
    features: [
      "Native Android file picker integration with Storage Access Framework",
      "Instant mobile ATS scoring cards with color-coded qualification indicators",
      "Voice-enabled mobile interview simulation mode with speech-to-text integration",
      "Offline review mode for previously analyzed resumes and interview transcripts",
    ],
    challenges: "Safely processing large PDF/DOCX files on resource-constrained mobile hardware without UI thread jank.",
    github: "https://github.com/MonuGurjar/placement-ai-android",
    demo: "https://github.com/MonuGurjar/placement-ai-android",
  },
  "placementai-doc": {
    id: "placementai-doc",
    title: "PlacementAI Documentation — System Architecture & Pipelines",
    overview: "System design specifications, Gemini 2.5 prompt engineering pipelines, ATS parsing heuristic documentation, and data schemas.",
    problem: "Complex AI evaluation pipelines require strict schema contracts and reproducibility for consistent scoring across client apps.",
    architecture: "System Architecture Blueprints ↔ Prompt Versioning ↔ API Contracts ↔ MongoDB Schema Specs.",
    dataset: "Evaluation rubrics, prompt templates, ATS parsing heuristics, API contracts.",
    model: "Deterministic AI prompting specification framework.",
    accuracy: "100% architectural contract consistency across Web and Android clients.",
    features: [
      "Detailed end-to-end pipeline blueprints from document upload to AI evaluation",
      "Versioned prompt engineering templates for Gemini 2.5 scoring and interviews",
      "MongoDB database collection schemas and indexing strategies",
      "API contract specifications and integration guides for third-party tools",
    ],
    challenges: "Maintaining deterministic scoring behavior across LLM model iterations through rigorous prompt testing suites.",
    github: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
  },
};

export const PRODUCTION_ENDPOINTS: ProductionEndpoint[] = [
  {
    name: "VOID Search Engine",
    domain: "voidcore.me",
    service: "3D Living Landscape & Parallax Search",
    url: "https://voidcore.me",
    description: "Private search frontend with living 3D procedural WebGL terrain, celestial sphere & GPU parallax.",
    stack: ["Three.js", "WebGL", "Next.js", "SearXNG API"],
    status: "ONLINE",
    statusColor: "text-[#00e639] border-[#00e639]/40 bg-[#00e639]/10",
  },
  {
    name: "MedRussia Platform",
    domain: "medrussia.voidcore.me",
    service: "Medical Student & Admission Portal",
    url: "https://medrussia.voidcore.me",
    description: "Multi-client healthcare platform serving medical curriculum lookups, admissions, and offline mobile sync.",
    stack: ["Next.js", "PostgreSQL", "Kotlin Android Sync", "REST"],
    status: "ONLINE",
    statusColor: "text-[#00e639] border-[#00e639]/40 bg-[#00e639]/10",
  },
  {
    name: "AcerX-Nitro-Sense",
    domain: "github.com/AcerX",
    service: "Linux Kernel sysfs & EC Fan Suite",
    url: "https://github.com/MonuGurjar/AcerX-Nitro-Sense",
    description: "Granular fan curve interpolation, 80% battery threshold protection & ACPI EC register control.",
    stack: ["C / Python", "sysfs", "Embedded Controller", "WMI"],
    status: "SHIPPED",
    statusColor: "text-[#7df4ff] border-[#7df4ff]/40 bg-[#7df4ff]/10",
  },
  {
    name: "PlacementAI Platform",
    domain: "github.com/PlacementAI",
    service: "AI ATS Scoring & Mock Interviews",
    url: "https://github.com/MonuGurjar/AI-Placement-Preparation-Platform",
    description: "Real-time PDF/DOCX tabular ATS resume scoring with Gemini 2.5 AI and native Android app.",
    stack: ["Gemini 2.5 AI", "Next.js", "Kotlin Android", "MongoDB"],
    status: "DEPLOYED",
    statusColor: "text-[#7df4ff] border-[#7df4ff]/40 bg-[#7df4ff]/10",
  },
];

export const WORKSTATION_SPECS: WorkstationSpec[] = [
  {
    label: "Host Machine",
    value: "Acer Nitro V 15 (ANV15-51)",
    detail: "Custom fan & EC thermal curve mapping via sysfs",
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
    value: "Rust (cargo) • Python (uv) • Kotlin",
    detail: "Android Studio, Neovim (Lua), GCC, Next.js / TypeScript",
    color: "text-[#00e639]",
  },
  {
    label: "Edge Network",
    value: "voidcore.me Domain Mesh",
    detail: "Cloudflare DNS, SSL/TLS 1.3, Vercel Edge Serverless",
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
    name: "VOID AI Engine",
    specs: "Autonomous Linux Desktop Assistant & System Telemetry",
    status: "RUNNING",
    statusColor: "text-secondary-fixed border-secondary-fixed",
  },
  {
    name: "VOID 3D Engine",
    specs: "Three.js / WebGL Celestial GPU Parallax Landscape",
    status: "ACTIVE",
    statusColor: "text-primary-fixed-dim border-primary-fixed-dim",
  },
  {
    name: "AcerX EC Daemon",
    specs: "Linux Kernel sysfs & Embedded Controller Interface",
    status: "LOADED",
    statusColor: "text-secondary-fixed border-secondary-fixed",
  },
];

export const COMMANDS: Record<string, string> = {
  help: "Available commands: help, whoami, profile, skills, projects, stack, uptime, architecture, models, github, contact, clear",
  whoami: "Unknown Kernel (Monu Gurjar) - Software Engineer | Autonomous AI & Systems Architect | Linux & Hardware Systems Builder.\nTagline: Building complete products, platforms and developer tools. Systems, not just apps.",
  profile: `NAME        : Unknown Kernel (Monu Gurjar)
ROLE        : Software Engineer
FOCUS       : Autonomous AI • Cross-Platform Ecosystems • Linux Systems
ENVIRONMENT : Linux (Arch / Garuda / Custom Kernel Tooling)
BUILDING    : VOID AI • VOID Search • VOID Core • AcerX • MedRussia • PlacementAI
APPROACH    : Build → Break → Understand Internals → Optimize → Ship`,
  skills: `LANGUAGES   : Python, Rust, C, Kotlin, TypeScript, JavaScript, Bash
SYSTEMS     : Linux Kernel (sysfs, V4L2, EC/WMI), Arch/Garuda, Docker, Git
AI & ML     : PyTorch, Gemini 2.5 AI, Local LLMs, RAG, Intent Parsing
FULL-STACK  : Next.js, React, Tailwind CSS, Native Android (Kotlin), Node.js, MongoDB, PostgreSQL`,
  projects: `Loading ecosystems from ./projects...
🌌 VOID Ecosystem:
  ├─ void ai assistant  : Privacy-first Autonomous Linux Desktop Assistant
  ├─ void               : Ecosystem Core Architecture & IPC Daemon Bus
  └─ void search engine : Minimalist Private Search with 3D Icy Landscape [https://voidcore.me]
💻 AcerX-Nitro-Sense    : Linux Hardware Management & NitroSense Alternative (sysfs/EC/WMI)
🏥 MedRussia Ecosystem:
  ├─ medrussia-web      : Responsive Next.js Web Healthcare Platform [https://medrussia.voidcore.me]
  ├─ medrussia-android  : Native Kotlin Mobile Client with Offline Cache
  └─ medrussia-doc      : Architecture, Central Data Layer & REST API Documentation
🚀 PlacementAI Platform:
  ├─ placement ai       : AI Career & Placement Ecosystem Engine
  ├─ web                : Next.js ATS Parser & Gemini 2.5 Mock Interview Portal
  ├─ android            : Native Kotlin Mobile Placement Preparation Client
  └─ doc                : ATS Pipeline Specifications & Architecture Docs`,
  endpoints: `Verified Live Production Endpoints:
- https://voidcore.me          [ONLINE] : VOID 3D Search Engine (Three.js WebGL & SearXNG)
- https://medrussia.voidcore.me [ONLINE] : MedRussia Healthcare Ecosystem (Next.js & PostgreSQL)
- https://github.com/MonuGurjar/AcerX-Nitro-Sense : Linux Kernel EC Hardware Suite
- https://github.com/MonuGurjar/AI-Placement-Preparation-Platform : Gemini 2.5 ATS Platform`,
  stack: `╔══════════════════════════════════════════════════════════════╗
║                        TECH STACK                            ║
╠══════════════════════════════════════════════════════════════╣
║  🐧 Linux / Sysfs / V4L2   ██████══════════════════  [92%]   ║
║  🦀 Rust + Systems         ████████████████████      [85%]   ║
║  🐍 Python (PyTorch / AI)  ████████████████████████  [95%]   ║
║  🟦 TypeScript / Next.js   ████████████████████████  [90%]   ║
║  🟪 Kotlin (Android)       ████████████████████      [85%]   ║
║  🔵 C (Systems / Kernel)   ██████████████            [70%]   ║
║  🐚 Bash / Shell Scripting █████████████████         [88%]   ║
╚══════════════════════════════════════════════════════════════╝`,
  uptime: `SYSTEM STATUS: BUILDING & SHIPPING
────────────────────────────────────────────
  AUTONOMOUS AI              [██████████████████░]  ACTIVE
  LINUX & HARDWARE SYSTEMS   [██████████████████░]  ACTIVE
  RUST & SYSTEMS DEV         [████████████████░░░]  ACTIVE
  ANDROID NATIVE (KOTLIN)    [████████████████░░░]  ACTIVE
  FULL-STACK PLATFORMS       [██████████████████░]  ACTIVE`,
  resume: "Accessing secure filesystem...\n[STATUS] Direct download via terminal disabled. Connect via Contact Channel.",
  github: "Redirecting to https://github.com/MonuGurjar...",
  contact: "GitHub: https://github.com/MonuGurjar\nChannel: contact@example.com",
  architecture: "Multi-Platform: Next.js Web / Kotlin Android -> FastAPI / Node -> Gemini 2.5 / Local LLM -> Linux sysfs / EC -> PostgreSQL / MongoDB",
  models: `Active AI Pipelines:
- Gemini 2.5 AI : ATS scoring, resume feedback & mock interviews (RUNNING)
- VOID AI Engine: Autonomous Linux desktop assistant & telemetry (ACTIVE)
- VOID 3D Canvas: WebGL GPU parallax living shaders (RUNNING)`,
  clear: "CLEAR",

  // Easter Eggs
  "sudo rm -rf /": "Nice try :) Kernel protection active.",
  "cat /etc/profile": `NAME        : Unknown Kernel (Monu Gurjar)
ROLE        : Software Engineer
FOCUS       : Autonomous AI • Cross-Platform Ecosystems • Linux Systems
ENVIRONMENT : Linux (Arch / Garuda / Custom Kernel Tooling)
BUILDING    : VOID AI • VOID Search • VOID Core • AcerX • MedRussia • PlacementAI
APPROACH    : Build → Break → Understand Internals → Optimize → Ship`,
  "hack nasa": "Access denied. Target unreachable from user space.",
  coffee: "☕ Dispensing virtual caffeine... Kernel operational.",
};

export const LOG_MESSAGES = [
  "VOID: Autonomous Linux engine daemon active.",
  "VOID Search: 3D celestial GPU parallax canvas loaded.",
  "VOID Core: Event bus and telemetry synchronization operational.",
  "AcerX: Polling sysfs/wmi embedded controller telemetry...",
  "MedRussia: Synchronizing Web & Native Kotlin Android data layers...",
  "PlacementAI: Gemini 2.5 ATS scoring engine initialized.",
  "Kernel: Probing /sys/devices and EC registers...",
  "Telemetry: Real-time fan curve and thermal states optimal.",
];
