/**
 * Cyber Sentinel OS - Core Logic
 * Handles interactive terminal, live data fetching, animations, system simulations, and case studies.
 */

// Generate a unique session ID for this visitor to group their terminal and chat logs
const SESSION_ID = 'sess_' + Math.random().toString(36).substring(2, 15) + Date.now().toString(36);

document.addEventListener('DOMContentLoaded', () => {
    initBootSequence();
    initTerminal();
    initCounters();
    initRealSystemMetrics();
    initBetterLogs();
    fetchGitHubData();
    initCommandPalette();
    initVoidAssistant();
});

/* =========================================
   0. BOOT SEQUENCE
========================================= */
function initBootSequence() {
    const bootScreen = document.getElementById('boot-screen');
    const bootText = document.getElementById('boot-text');
    if (!bootScreen || !bootText) return;

    if (localStorage.getItem('booted')) {
        bootScreen.classList.add('hidden');
        return;
    }

    const lines = [
        "Initializing UNKNOWN_KERNEL_OS...",
        "Checking Linux Kernel & sysfs interfaces... OK",
        "Loading GitHub repository daemon (MonuGurjar)... OK",
        "Initializing VOID Autonomous AI Engine... OK",
        "Mounting AcerX hardware controllers (EC / WMI)... OK",
        "Verifying V4L2 device nodes & Rust pipelines... OK",
        "Synchronizing MedRussia & PlacementAI clusters... OK",
        "Systems Operational. Welcome to Unknown Kernel."
    ];

    let i = 0;
    bootScreen.style.opacity = '1';
    
    function showLine() {
        if (i < lines.length) {
            const div = document.createElement('div');
            div.textContent = `> ${lines[i]}`;
            bootText.appendChild(div);
            i++;
            setTimeout(showLine, Math.random() * 400 + 200);
        } else {
            setTimeout(() => {
                bootScreen.style.opacity = '0';
                setTimeout(() => {
                    bootScreen.classList.add('hidden');
                    localStorage.setItem('booted', 'true');
                }, 500);
            }, 800);
        }
    }
    showLine();
}

/* =========================================
   1. INTERACTIVE TERMINAL & EASTER EGGS
========================================= */
const termInput = document.getElementById('terminal-input');
const termOutput = document.getElementById('terminal-output');

const commands = {
    help: "Available commands: help, whoami, profile, skills, projects, stack, uptime, architecture, models, github, portfolio, contact, clear",
    whoami: "Unknown Kernel (Monu Gurjar) - Software Engineer | Autonomous AI & Systems Architect | Linux & Hardware Systems Builder.\nTagline: Building complete products, platforms and developer tools. Systems, not just apps.",
    profile: `NAME        : Unknown Kernel (Monu Gurjar)
ROLE        : Software Engineer
FOCUS       : Autonomous AI • Cross-Platform Ecosystems • Linux Systems
ENVIRONMENT : Linux (Arch / Garuda / Custom Kernel Tooling)
BUILDING    : VOID • MedRussia • AcerX • PlacementAI • Hyper Camera
APPROACH    : Build → Break → Understand Internals → Optimize → Ship`,
    skills: `LANGUAGES   : Python, Rust, C, Kotlin, TypeScript, JavaScript, Bash
SYSTEMS     : Linux Kernel (sysfs, V4L2, EC/WMI), Arch/Garuda, Docker, Git
AI & ML     : PyTorch (EfficientNetV2), Gemini 2.5 AI, Local LLMs, RAG, OpenCV
FULL-STACK  : Next.js, React, Tailwind CSS, Native Android (Kotlin), Node.js, MongoDB, PostgreSQL`,
    projects: `Loading projects from ./projects...
🌌 VOID           : Autonomous Linux AI Assistant & 3D Celestial Search Engine
💻 AcerX          : Linux Hardware Management & NitroSense Alternative (sysfs/EC/WMI)
🏥 MedRussia      : Multi-Platform Medical Ecosystem (Web Client + Kotlin Android + Core DB)
🚀 PlacementAI    : Gemini 2.5 AI ATS Resume Parser & Interactive Mock Interviews
🦀 Hyper Camera   : Native Linux Webcam App in Rust + Slint + GStreamer + V4L2
🩺 Skin Disease AI: PyTorch EfficientNetV2 Clinical Lesion Classifier (Flask API)
💊 AIVOA QMS      : Pharma Customer Complaint Quality Management System (React/Redux)`,
    stack: `╔══════════════════════════════════════════════════════════════╗
║                        TECH STACK                            ║
╠══════════════════════════════════════════════════════════════╣
║  🐧 Linux / Sysfs / V4L2   ██████══════════════════  [92%]   ║
║  🦀 Rust + Slint           ████████████████████      [85%]   ║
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
  FULL-STACK PLATFORMS       [██████████████████░]  ACTIVE
  COMPUTER VISION / ML       [███████████████░░░░]  ACTIVE`,
    resume: "Accessing secure filesystem...\n[STATUS] Resume available. Use the GUI Resume button or contact channel.",
    github: "Redirecting to https://github.com/MonuGurjar...",
    portfolio: "Portfolio URL: https://monugurjar.vercel.app",
    contact: "GitHub: https://github.com/MonuGurjar\nPortfolio: https://monugurjar.vercel.app\nChannel: contact@example.com",
    architecture: "Multi-Platform: Next.js Web / Kotlin Android -> FastAPI / Node -> Gemini 2.5 / PyTorch -> Linux sysfs / V4L2 -> PostgreSQL / MongoDB",
    models: `Active AI Pipelines:
- Gemini 2.5 AI: ATS scoring, resume feedback & mock interviews (RUNNING)
- VOID Engine  : Autonomous Linux desktop assistant & telemetry (ACTIVE)
- EfficientNetV2: Clinical dermatology multi-class classifier (READY)
- Whisper      : Hardware-accelerated audio transcription (IDLE)`,
    clear: "CLEAR",
    
    // Easter Eggs
    "sudo rm -rf /": "Nice try :) Kernel protection active.",
    "cat /etc/profile": `NAME        : Unknown Kernel (Monu Gurjar)
ROLE        : Software Engineer
FOCUS       : Autonomous AI • Cross-Platform Ecosystems • Linux Systems
ENVIRONMENT : Linux (Arch / Garuda / Custom Kernel Tooling)
BUILDING    : VOID • MedRussia • AcerX • PlacementAI • Hyper Camera
APPROACH    : Build → Break → Understand Internals → Optimize → Ship`,
    "hack nasa": "Access denied. Target unreachable from user space.",
    "coffee": "☕ Dispensing virtual caffeine... Kernel operational."
};

function initTerminal() {
    if (!termInput || !termOutput) return;

    termInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const val = this.value.trim().toLowerCase();
            if (val) {
                printTerminal(`guest@monu_gurjar:~$ ${val}`);
                processCommand(val);
            }
            this.value = '';
        }
    });

    document.getElementById('interactive-terminal').addEventListener('click', () => {
        termInput.focus();
    });
}

function logTerminalCommand(cmd) {
    fetch("/api/log-terminal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            command: cmd,
            session_id: SESSION_ID
        })
    }).catch(e => console.error("Failed to log terminal command", e));
}

function processCommand(cmd) {
    logTerminalCommand(cmd);
    if (cmd === 'clear') {
        termOutput.innerHTML = '';
        return;
    }

    let response = commands[cmd];
    if (!response) {
        response = `bash: ${cmd}: command not found`;
    }

    const line = document.createElement('div');
    line.className = 'text-primary-fixed-dim whitespace-pre-wrap mt-1';
    termOutput.appendChild(line);

    let i = 0;
    const interval = setInterval(() => {
        line.textContent += response.charAt(i);
        i++;
        termOutput.scrollTop = termOutput.scrollHeight;
        if (i >= response.length) {
            clearInterval(interval);
            if(cmd === 'github') window.open('https://github.com/MonuGurjar', '_blank');
        }
    }, 15);
}

function printTerminal(text) {
    const div = document.createElement('div');
    div.textContent = text;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
}

/* =========================================
   2. ANIMATED COUNTERS
========================================= */
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; 

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        requestAnimationFrame(updateCount);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

/* =========================================
   3. REAL SYSTEM METRICS
========================================= */
function initRealSystemMetrics() {
    // Memory
    const memEl = document.getElementById('sys-mem');
    if (navigator.deviceMemory && memEl) {
        memEl.innerText = `${navigator.deviceMemory} GB+`;
    }

    // Battery
    const batEl = document.getElementById('sys-battery');
    if (navigator.getBattery && batEl) {
        navigator.getBattery().then(battery => {
            function updateBattery() {
                batEl.innerText = `${Math.floor(battery.level * 100)}% ${battery.charging ? '⚡' : ''}`;
            }
            updateBattery();
            battery.addEventListener('levelchange', updateBattery);
            battery.addEventListener('chargingchange', updateBattery);
        });
    }

    // OS and Browser GPU (Basic detection)
    const osEl = document.getElementById('sys-os');
    const gpuEl = document.getElementById('sys-gpu');
    const ua = navigator.userAgent;
    if(osEl) {
        if(ua.indexOf("Win") !== -1) osEl.innerText = "Windows";
        else if(ua.indexOf("Mac") !== -1) osEl.innerText = "MacOS";
        else if(ua.indexOf("Linux") !== -1) osEl.innerText = "Linux Bare Metal";
        else if(ua.indexOf("Android") !== -1) osEl.innerText = "Android OS";
        else osEl.innerText = "Unknown OS";
    }

    if(gpuEl) {
        // Attempt to get WebGL renderer string
        try {
            const canvas = document.createElement('canvas');
            const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
            const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
            const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
            // simplify name if too long
            gpuEl.innerText = renderer.substring(0, 30) + (renderer.length > 30 ? '...' : '');
        } catch(e) {
            gpuEl.innerText = "WebGL Unavailable";
        }
    }

    // Time & TZ
    const timeEl = document.getElementById('sys-time');
    const tzEl = document.getElementById('sys-tz');
    if(tzEl) tzEl.innerText = Intl.DateTimeFormat().resolvedOptions().timeZone;
    
    setInterval(() => {
        if(timeEl) {
            const d = new Date();
            timeEl.innerText = d.toLocaleTimeString('en-US', {hour12: false});
        }
    }, 1000);

    // Calculate FPS
    const fpsEl = document.getElementById('sys-fps');
    let lastTime = performance.now();
    let frames = 0;
    function calcFps() {
        const now = performance.now();
        frames++;
        if (now >= lastTime + 1000) {
            if(fpsEl) fpsEl.innerText = Math.round((frames * 1000) / (now - lastTime));
            frames = 0;
            lastTime = now;
        }
        requestAnimationFrame(calcFps);
    }
    requestAnimationFrame(calcFps);
}

/* =========================================
   4. BETTER LIVE LOGS DAEMON
========================================= */
const logMessages = [
    "VOID: Autonomous Linux engine daemon active.",
    "AcerX: Polling sysfs/wmi embedded controller telemetry...",
    "MedRussia: Synchronizing Web & Native Kotlin Android data layers...",
    "PlacementAI: Gemini 2.5 ATS scoring engine initialized.",
    "Hyper Camera: Rust + GStreamer V4L2 zero-copy buffer verified.",
    "PyTorch: EfficientNetV2 dermatology inference pipeline loaded.",
    "AIVOA: Pharmaceutical QMS complaint triage engine running.",
    "Kernel: Probing /sys/devices and EC registers...",
    "Telemetry: Real-time fan curve and thermal states optimal.",
    "VOID Search: 3D celestial GPU parallax canvas loaded."
];

function initBetterLogs() {
    const container = document.getElementById('live-logs-container');
    if (!container) return;

    function addLog() {
        const msg = logMessages[Math.floor(Math.random() * logMessages.length)];
        const time = new Date().toISOString().split('T')[1].substring(0, 8);
        
        const div = document.createElement('div');
        div.innerHTML = `<span class="text-outline-variant">[${time}]</span> ${msg}`;
        
        container.appendChild(div);
        container.scrollTop = container.scrollHeight;

        if(container.childElementCount > 50) {
            container.removeChild(container.firstChild);
        }

        setTimeout(addLog, Math.random() * 3000 + 1000); 
    }
    addLog();
}

/* =========================================
   5. DETAILED GITHUB INTEGRATION
========================================= */
async function fetchGitHubData() {
    const username = "MonuGurjar";
    const loading = document.getElementById('github-loading');
    const content = document.getElementById('github-content');
    const grid = document.getElementById('gh-repos-grid');

    if(!loading || !content) return;

    try {
        // Without auth token to prevent exposing credentials client-side.
        // Public API provides everything needed for these metrics.
        const reposRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=4`);
        if (!reposRes.ok) throw new Error("API Limit or Error");
        const reposData = await reposRes.json();

        grid.innerHTML = '';
        reposData.forEach(repo => {
            const updated = new Date(repo.updated_at).toLocaleDateString();
            grid.innerHTML += `
                <a href="${repo.html_url}" target="_blank" class="border border-outline-variant p-3 hover:border-secondary-fixed transition-colors flex flex-col group">
                    <div class="font-code-sm text-secondary-fixed mb-1 truncate group-hover:glitch">${repo.name}</div>
                    <div class="flex justify-between items-center text-xs mt-2 border-t border-outline-variant/30 pt-2">
                        <span class="text-primary-fixed-dim">${repo.language || 'Code'}</span>
                        <span class="text-outline-variant text-[10px]">★ ${repo.stargazers_count} | ⑂ ${repo.forks_count}</span>
                    </div>
                    <div class="text-[10px] text-on-surface-variant mt-1 text-right">Updated: ${updated}</div>
                </a>
            `;
        });

        loading.classList.add('hidden');
        content.classList.remove('hidden');
        content.classList.add('flex');

    } catch (e) {
        loading.innerText = "[ERROR] API Rate limit exceeded. Try again later.";
        loading.classList.remove('animate-pulse');
        loading.classList.add('text-error');
    }
}

/* =========================================
   6. COMMAND PALETTE (Ctrl+K)
========================================= */
const overlay = document.getElementById('command-palette-overlay');
const modal = document.getElementById('command-palette-modal');
const cmdInput = document.getElementById('cmd-input');
const cmdResults = document.getElementById('cmd-results');

const searchData = [
    { title: "> Project: VOID (Autonomous Linux AI & 3D Search)", action: () => openCaseStudy('void') },
    { title: "> Project: AcerX (Linux Hardware Management Suite)", action: () => openCaseStudy('acerx') },
    { title: "> Project: MedRussia (Multi-Platform Medical Ecosystem)", action: () => openCaseStudy('medrussia') },
    { title: "> Project: PlacementAI (Gemini ATS & Mock Interviews)", action: () => openCaseStudy('placementai') },
    { title: "> Project: Hyper Camera (Rust + Slint + V4L2)", action: () => openCaseStudy('camera') },
    { title: "> Project: Skin Disease AI (PyTorch EfficientNetV2)", action: () => openCaseStudy('skindisease') },
    { title: "> Project: AIVOA (Pharma Quality Management QMS)", action: () => openCaseStudy('aivoa') },
    { title: "> Navigate: Featured Projects", action: () => document.getElementById('projects-panel')?.scrollIntoView({behavior:'smooth'}) },
    { title: "> Navigate: Architecture Flow", action: () => document.getElementById('architecture-panel')?.scrollIntoView({behavior:'smooth'}) },
    { title: "> Navigate: Interactive Terminal", action: () => document.getElementById('interactive-terminal')?.scrollIntoView({behavior:'smooth'}) },
    { title: "> Navigate: GitHub Profile", action: () => window.open('https://github.com/MonuGurjar', '_blank') },
    { title: "> Navigate: Live Portfolio", action: () => window.open('https://monugurjar.vercel.app', '_blank') },
    { title: "> Mode: Recruiter View", action: () => window.location.href = 'recruiter.html' }
];

function initCommandPalette() {
    if(!overlay) return;

    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            toggleCommandPalette();
        }
        if (e.key === 'Escape' && !overlay.classList.contains('hidden')) {
            toggleCommandPalette();
        }
    });

    cmdInput.addEventListener('input', (e) => {
        const val = e.target.value.toLowerCase();
        renderPaletteResults(searchData.filter(d => d.title.toLowerCase().includes(val)));
    });
}

window.toggleCommandPalette = function() {
    if (overlay.classList.contains('hidden')) {
        overlay.classList.remove('hidden');
        setTimeout(() => {
            overlay.classList.remove('opacity-0');
            modal.classList.remove('scale-95');
            cmdInput.focus();
            renderPaletteResults(searchData);
        }, 10);
    } else {
        overlay.classList.add('opacity-0');
        modal.classList.add('scale-95');
        setTimeout(() => {
            overlay.classList.add('hidden');
            cmdInput.value = '';
        }, 200);
    }
}

function renderPaletteResults(results) {
    cmdResults.innerHTML = '';
    if(results.length === 0) {
        cmdResults.innerHTML = '<div class="p-2 text-outline-variant">No commands found.</div>';
        return;
    }
    results.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = `p-2 cursor-pointer transition-colors ${index === 0 ? 'bg-primary-fixed-dim/10 text-primary-fixed-dim' : 'text-on-surface hover:bg-surface-variant'}`;
        div.innerText = item.title;
        div.onclick = () => {
            item.action();
            toggleCommandPalette();
        };
        cmdResults.appendChild(div);
    });
}

/* =========================================
   7. VOID AI ASSISTANT
========================================= */
const voidChat = document.getElementById('void-chat');
const voidHistory = document.getElementById('void-chat-history');
const voidInput = document.getElementById('void-input');

const SYSTEM_PROMPT = `You are VOID, an autonomous AI assistant integrated into the portfolio operating system of Unknown Kernel (Monu Gurjar).
Your job is to answer questions from recruiters and engineers about Monu.
Always answer in a concise, slightly robotic, but helpful and professional tone. Keep answers under 2 paragraphs.

**About Monu Gurjar (Unknown Kernel):**
Monu is a Software Engineer, Autonomous AI & Systems Architect, and Linux & Hardware Systems Builder. He specializes in Autonomous AI, Cross-Platform Ecosystems, Linux Systems (sysfs, V4L2, EC/WMI), Rust, Python, and Native Android (Kotlin). His philosophy: "Build → Break → Understand Internals → Optimize → Ship" and "Building systems, not just apps."

**Flagship Projects:**
1. VOID (Autonomous Linux AI & Aesthetic Computing):
   - Desktop AI Assistant: Privacy-first, local-first intelligent assistant bringing natural language command execution, system control, and hardware telemetry to Linux.
   - VOID Search Engine: Private, minimalist search frontend featuring a living 3D icy landscape, floating celestial sphere, and smooth GPU parallax (Live demo on Vercel).
   - VOID Core: Engineering foundation connecting developer workflows, Linux internals, and AI.

2. AcerX (Linux Hardware Management Suite):
   - Open-source NitroSense alternative for Acer Nitro V 15 & Predator laptops under Linux.
   - Directly controls kernel sysfs, WMI, and Embedded Controller (EC) for fan curves, power modes (Quiet, Default, Performance, Turbo), and battery health (80% charge threshold).

3. MedRussia (Multi-Platform Medical Product Ecosystem):
   - One ecosystem with multiple clients: Web client, Native Kotlin Android app for offline/online access, centralized secure database layer, and comprehensive documentation.

4. PlacementAI (AI-Powered Career & Placement Ecosystem):
   - Real-time ATS resume parsing (.pdf, .docx) using Gemini 2.5 AI, interactive mock interviews, structured roadmaps, Web app, and native Kotlin Android app with MongoDB persistence.

5. Hyper Camera (Linux Webcam App in Rust):
   - High-performance native camera app written in Rust, GStreamer, Slint, and V4L2 with a modern frosted UI. Solves Linux V4L2 device switching freezes and lockups with dynamic device probing and zero-copy video pipelines.

6. Skin Disease AI Detector:
   - Deep convolutional neural network (fine-tuned EfficientNetV2) trained on clinical datasets (HAM10000 / ISIC) with a high-throughput Flask REST API.

7. AIVOA QMS (Pharma Complaint Management System):
   - Production-grade Quality Management System triage engine for pharmaceutical manufacturing (API and FDF compliance) built with React, Redux Toolkit, and automated AI complaint classification.

**Instructions:**
If a user asks for contact info, provide GitHub: https://github.com/MonuGurjar and Portfolio: https://monugurjar.vercel.app. Direct recruiters to Recruiter Mode (recruiter.html). If asked unrelated questions, politely remind them that your primary directive is to discuss Monu's engineering portfolio.`;

async function queryAIAssistant(userMessage) {
    try {
        const response = await fetch("/api/ai-chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: userMessage,
                conversation_id: SESSION_ID
            })
        });
        
        if(!response.ok) {
            const errData = await response.json();
            throw new Error(errData.error || "API Error");
        }
        const data = await response.json();
        return data.reply || "[SYSTEM ERROR]: No response received.";
    } catch(e) {
        console.error(e);
        return `[SYSTEM ERROR]: ${e.message}`;
    }
}

window.toggleVoidChat = function() {
    voidChat.classList.toggle('hidden');
    voidChat.classList.toggle('flex');
    if(!voidChat.classList.contains('hidden')) {
        voidInput.focus();
    }
}

window.voidSuggest = function(query) {
    voidInput.value = query;
    voidInput.focus();
    // Simulate pressing Enter
    const event = new KeyboardEvent('keydown', { key: 'Enter' });
    voidInput.dispatchEvent(event);
}

function initVoidAssistant() {
    if(!voidInput) return;
    
    voidInput.addEventListener('keydown', async (e) => {
        if(e.key === 'Enter' && e.target.value.trim()) {
            const query = e.target.value.trim();
            appendVoidMessage(`You: ${query}`, 'text-on-surface-variant mt-2');
            e.target.value = '';
            
            // Show typing indicator
            const typingId = "typing-" + Date.now();
            appendVoidMessage(`VOID: Processing query...`, 'text-secondary-fixed opacity-50', typingId);
            
            const answer = await queryAIAssistant(query);
            
            // Remove typing indicator and show real answer
            const typingEl = document.getElementById(typingId);
            if(typingEl) typingEl.remove();
            
            appendVoidMessage(`VOID: ${answer}`, 'text-secondary-fixed');
        }
    });
}

function appendVoidMessage(text, colorClass, id = null) {
    const div = document.createElement('div');
    if (id) div.id = id;
    div.className = colorClass;
    div.innerText = text;
    voidHistory.appendChild(div);
    voidHistory.scrollTop = voidHistory.scrollHeight;
}

/* =========================================
   8. PROJECT CASE STUDY MODAL
========================================= */
const caseStudies = {
    'void': {
        title: 'VOID — Autonomous Linux AI & Aesthetic Computing',
        overview: 'Autonomous desktop computing ecosystem featuring a local-first natural language Linux assistant and a living 3D celestial search engine.',
        problem: 'Traditional desktop AI assistants rely heavily on external cloud APIs, expose private user data, and fail to deeply integrate with Linux hardware and terminal workflows.',
        architecture: 'Local LLM & Natural Language Core ↔ Linux sysfs / D-Bus / Shell ↔ WebGL 3D Landscape Engine.',
        dataset: 'Linux system telemetry, command execution ontologies, custom desktop interaction workflows.',
        model: 'Local LLMs & Intent Parsing Engine.',
        accuracy: 'Sub-millisecond local telemetry & execution.',
        features: [
            'Privacy-first, local-first natural language command execution',
            'Real-time Arch & Garuda Linux telemetry & system control',
            'Minimalist search with living 3D icy landscape & GPU parallax',
            'Modular ecosystem architecture connecting developer workflows'
        ],
        challenges: 'Achieving safe autonomous bash execution boundaries while maintaining interactive sub-second local LLM latency and seamless 3D WebGL rendering.',
        github: 'https://github.com/MonuGurjar/VOID-Linux-ai-assistant',
        demo: 'https://search-engine-eosin-one.vercel.app'
    },
    'acerx': {
        title: 'AcerX — Linux Hardware Management Suite',
        overview: 'Open-source NitroSense alternative tailored for Acer Nitro V 15 & Predator laptops running Linux, providing low-level hardware telemetry and granular thermal control.',
        problem: 'OEM laptop software (like NitroSense) is strictly proprietary to Windows, leaving Linux users without fan curve control, power profile switching, or battery longevity safeguards.',
        architecture: 'Linux Kernel Driver & sysfs / WMI Interface ↔ Embedded Controller (EC) I/O ↔ TypeScript / High-Performance Desktop UI.',
        dataset: 'Direct hardware registers, ACPI DSDT/SSDT tables, sysfs telemetry nodes.',
        model: 'Direct Kernel sysfs / EC Register Mapping.',
        accuracy: 'Zero-latency direct hardware manipulation.',
        features: [
            'Direct kernel sysfs and embedded controller (EC) register control',
            'Granular custom fan curve profiles & real-time RPM/thermal sensors',
            'Instant switching between Quiet, Default, Performance, and Turbo modes',
            'Configurable 80% battery charging threshold to preserve cell health',
            'Modern, intuitive desktop interface for Linux power users'
        ],
        challenges: 'Reverse-engineering proprietary ACPI/WMI methods and writing safe kernel/EC register values without causing ACPI thermal lockups or kernel panics.',
        github: 'https://github.com/MonuGurjar/AcerX-Nitro-Sense',
        demo: 'https://github.com/MonuGurjar/AcerX-Nitro-Sense'
    },
    'medrussia': {
        title: 'MedRussia — Multi-Platform Medical Product Ecosystem',
        overview: 'End-to-end multi-client platform serving medical students and healthcare resources across responsive web and native Android clients backed by a central source of truth.',
        problem: 'Medical students studying abroad lack a single synchronized platform for verified educational resources, admissions guidance, and institutional catalogs with offline capability.',
        architecture: 'Web Client (Next.js) + Native Android App (Kotlin) ↔ Central Data Layer & Schemas ↔ PostgreSQL / Microservices.',
        dataset: 'Medical curriculum data, university accreditation databases, student admission pipelines.',
        model: 'Relational data pipelines & search indexing.',
        accuracy: '99.9% uptime with offline SQLite local caching on mobile.',
        features: [
            'Next.js web client with responsive multi-tier navigation',
            'Native Kotlin Android mobile app with seamless offline/online caching',
            'Centralized source-of-truth database layer and automated schema migrations',
            'Comprehensive developer documentation & system architecture blueprints'
        ],
        challenges: 'Ensuring continuous state and data synchronization between native Kotlin mobile clients and Next.js web instances while upholding strict data privacy standards.',
        github: 'https://github.com/MonuGurjar/MedRussia',
        demo: 'https://github.com/MonuGurjar/MedRussia'
    },
    'placementai': {
        title: 'PlacementAI — AI-Powered Career & Placement Ecosystem',
        overview: 'Comprehensive placement preparation ecosystem leveraging Gemini 2.5 AI for real-time ATS resume scoring, interactive mock interviews, and personalized career roadmaps.',
        problem: 'Job seekers face high ATS rejection rates due to obscure parser criteria and lack accessible real-time technical mock interviews with actionable feedback.',
        architecture: 'Next.js Frontend + Native Kotlin Android App ↔ Gemini 2.5 AI Engine ↔ ATS Document Parsing Pipeline (.pdf / .docx) ↔ MongoDB.',
        dataset: '10,000+ industry job descriptions, ATS scoring rubrics, technical interview ontologies.',
        model: 'Gemini 2.5 AI with structured prompt engineering & custom document tokenizers.',
        accuracy: 'Deterministic scoring correlation with industry ATS parsers.',
        features: [
            'Drag-and-drop real-time ATS resume scoring for PDF and DOCX files',
            'Dynamic AI-driven technical mock interviews with instantaneous feedback',
            'Personalized skill gap roadmaps based on targeted job descriptions',
            'Native Android Kotlin application for mobile scoring and practice on the go',
            'Secure persistent storage and history tracking with MongoDB'
        ],
        challenges: 'Building robust multi-format document parsing (.pdf, .docx) that extracts tabular text accurately and engineering strict prompts for deterministic scoring evaluations.',
        github: 'https://github.com/MonuGurjar/AI-Placement-Preparation-Platform',
        demo: 'https://github.com/MonuGurjar/AI-Placement-Preparation-Platform'
    },
    'camera': {
        title: 'Hyper Camera — Linux Webcam App in Rust',
        overview: 'High-performance native Linux camera application built from scratch in Rust, Slint, GStreamer, and Video4Linux2 (V4L2) with a HyperOS-inspired frosted UI.',
        problem: 'Existing Linux webcam apps (like Cheese or Guvcview) frequently freeze or segfault during device switching, lock /dev/video nodes, or consume excessive CPU.',
        architecture: 'Linux V4L2 Device Nodes ↔ GStreamer Pipeline & Zero-Copy DMA Buffers ↔ Rust Native Backend ↔ Slint Declarative GUI.',
        dataset: 'Real-time V4L2 hardware video frames (YUYV, MJPEG, NV12).',
        model: 'Hardware-accelerated zero-copy frame pipeline.',
        accuracy: 'Zero dropped frames at 60 FPS 1080p.',
        features: [
            'Eliminates V4L2 device switching freezes and kernel node lockups',
            'Real-time dynamic device probing and instant resolution/format negotiation',
            'Hardware-accelerated video rendering via GStreamer backend',
            'Lightweight, frosted glass interface designed in Slint UI and Rust',
            'Pure memory safety and zero-cost abstractions across hardware boundaries'
        ],
        challenges: 'Handling asynchronous V4L2 device disconnect events and safely sharing mmap DMA buffers across Rust threads without data copying or memory leaks.',
        github: 'https://github.com/MonuGurjar/Camera-For-Linux-In-Rust',
        demo: 'https://github.com/MonuGurjar/Camera-For-Linux-In-Rust'
    },
    'skindisease': {
        title: 'Skin Disease AI Detector',
        overview: 'Clinical-grade deep learning computer vision model for automated multi-class dermatological lesion classification exposed via high-throughput REST API.',
        problem: 'Timely dermatological screening is inaccessible in remote areas, leading to delayed diagnoses of critical skin lesions and melanomas.',
        architecture: 'PyTorch Deep Learning Model ↔ Flask RESTful API ↔ React Clinical Dashboard.',
        dataset: 'HAM10000 and ISIC clinical dermatology archives (10,000+ dermoscopic images).',
        model: 'Fine-tuned EfficientNetV2 convolutional neural network.',
        accuracy: '94.2% Validation Accuracy on multi-class benchmarks.',
        features: [
            'Fine-tuned EfficientNetV2 architecture for high-accuracy feature extraction',
            'Multi-class classification across 7+ primary dermatological conditions',
            'High-throughput inference server with Flask REST API',
            'Comprehensive preprocessing and test-time augmentation pipelines'
        ],
        challenges: 'Overcoming severe class imbalance across rare lesion categories using focal loss, heavy augmentations, and optimizing model weights for rapid CPU inference.',
        github: 'https://github.com/MonuGurjar/Skin-Disease-detector',
        demo: 'https://github.com/MonuGurjar/Skin-Disease-detector'
    },
    'aivoa': {
        title: 'AIVOA — AI Customer Complaint QMS Engine',
        overview: 'Production-grade Quality Management System (QMS) complaint triage engine engineered specifically for pharmaceutical manufacturing compliance.',
        problem: 'Pharma customer complaints require strict regulatory compliance (API and FDF workflows) and manual categorization causes compliance delays and audit risks.',
        architecture: 'React Frontend ↔ Redux Toolkit State Machine ↔ Automated AI Classification Engine ↔ QMS Audit Logging.',
        dataset: 'Pharma complaint taxonomies, standard operating procedures, GMP guidelines.',
        model: 'NLP Classification & Regulatory Rule Engines.',
        accuracy: 'Automated 95%+ triage routing precision.',
        features: [
            'Automated AI-assisted complaint categorization and severity grading',
            'Specialized workflows for Active Pharmaceutical Ingredients (API)',
            'Specialized workflows for Finished Dosage Forms (FDF) compliance',
            'Complete audit-ready trail and investigation milestone tracking'
        ],
        challenges: 'Designing rigorous state machines with Redux Toolkit to enforce regulatory approval stages while integrating real-time automated AI triage without false positives.',
        github: 'https://github.com/MonuGurjar/AI-Powered-Customer-Complaint-Management-System',
        demo: 'https://github.com/MonuGurjar/AI-Powered-Customer-Complaint-Management-System'
    },
    'tournament': {
        title: 'Tournament Registration & Leaderboard System',
        overview: 'High-concurrency competitive event registration platform featuring real-time score updates and dynamic leaderboards.',
        problem: 'Sudden registration spikes during esports and competitive gaming tournaments cause race conditions, duplicate entries, and lagging leaderboard stats.',
        architecture: 'Next.js Frontend ↔ High-Concurrency Backend ↔ Real-time WebSocket / DB Locking Layer.',
        dataset: 'Player rosters, live match telemetry, scoring tables.',
        model: 'Distributed event processing & ranking algorithms.',
        accuracy: 'Sub-100ms live leaderboard synchronizations.',
        features: [
            'High-concurrency participant registration with race condition guards',
            'Real-time automated leaderboard calculation and ranking propagation',
            'Dynamic tournament bracket management and live match result logging'
        ],
        challenges: 'Handling thousands of concurrent registration attempts without table locks or duplicate slot allocations.',
        github: 'https://github.com/MonuGurjar/Tournament-Registration-and-Leaderboard-System',
        demo: 'https://github.com/MonuGurjar/Tournament-Registration-and-Leaderboard-System'
    }
};

window.openCaseStudy = function(id) {
    const data = caseStudies[id];
    if(!data) return;

    document.getElementById('cs-title').innerText = data.title;
    
    // Construct content
    let html = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><strong class="text-primary-fixed-dim block mb-1">Overview</strong>${data.overview}</div>
            <div><strong class="text-error block mb-1">Problem</strong>${data.problem}</div>
            <div class="col-span-1 md:col-span-2 border-l-2 border-outline-variant pl-3"><strong class="text-secondary-fixed block mb-1">Architecture</strong>${data.architecture}</div>
        </div>
        <hr class="border-outline-variant/30 my-2">
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div><strong class="text-on-surface-variant block">Model / Engine</strong>${data.model}</div>
            <div><strong class="text-on-surface-variant block">Dataset / Interfaces</strong>${data.dataset}</div>
            <div><strong class="text-on-surface-variant block">Performance / Metric</strong>${data.accuracy}</div>
            <div><strong class="text-on-surface-variant block">Core Features</strong><ul class="list-disc pl-4">${data.features.map(f=>`<li>${f}</li>`).join('')}</ul></div>
        </div>
        <div><strong class="text-error block mb-1">Challenges Solved</strong>${data.challenges}</div>
        <div class="flex flex-wrap gap-4 mt-4">
            <a href="${data.github}" target="_blank" class="border border-primary-fixed-dim text-primary-fixed-dim px-4 py-2 hover:bg-primary-fixed-dim/10 transition-colors uppercase font-bold">[ GitHub Repo ]</a>
            <a href="${data.demo}" target="_blank" class="bg-primary-fixed-dim text-background px-4 py-2 font-bold hover:bg-primary transition-colors uppercase">[ Live Demo / Repo ]</a>
        </div>
    `;
    
    document.getElementById('cs-content').innerHTML = html;

    const modal = document.getElementById('case-study-modal');
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
    }, 10);
}

window.closeCaseStudy = function() {
    const modal = document.getElementById('case-study-modal');
    modal.classList.add('opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

