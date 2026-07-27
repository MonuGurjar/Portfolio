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
        "Initializing MONU_OS...",
        "Checking Kernel... OK",
        "Loading GitHub configuration...",
        "Connecting APIs... OK",
        "Loading AI Models (Gemma, Whisper)...",
        "Validating CUDA cores...",
        "Portfolio Ready."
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
    help: "Available commands: help, whoami, skills, projects, resume, github, contact, architecture, models, clear",
    whoami: "Monu Gurjar - AI Engineer, API & Backend Developer, Python Devloper.",
    skills: "Python [||||||||||] 75%\nProjects Built 8\nAI & ML [|||||||||-] 90%\nLinux [||||||||||] 90%",
    projects: "Loading projects...\n- MedRussia (Web)\n- Skin-Disease-detector (AI)\n- Camera-For-Linux-In-Rust\n- ENMA-Linux-ai-assistant",
    resume: "Accessing secure filesystem...\n[ERROR] Direct download via terminal disabled. Use GUI contact panel.",
    github: "Redirecting to https://github.com/MonuGurjar...",
    contact: "Email: SECURE_CHANNEL_OPEN\nLinkedIn: Monu Gurjar",
    architecture: "Next.js -> FastAPI -> PyTorch/RAG -> PostgreSQL -> Redis -> Linux",
    models: "Active Models:\n- Gemma (6GB VRAM, RUNNING)\n- Whisper (IDLE)\n- Qwen (LOADED)",
    clear: "CLEAR",
    
    // Easter Eggs
    "sudo rm -rf /": "Nice try :)",
    "hack nasa": "Access denied.",
    "coffee": "☕ Dispensing virtual caffeine..."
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
    "Loading GitHub repositories...",
    "MedRussia indexed.",
    "Scanning portfolio...",
    "AI assistant initialized.",
    "Loading recruiter mode...",
    "Checking CUDA support...",
    "Loaded Gemma model.",
    "Verifying V4L2 drivers for Rust camera...",
    "PyTorch tensors synchronized.",
    "Fetching live browser metrics..."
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
    { title: "> Navigate: Projects", action: () => document.getElementById('projects-panel').scrollIntoView({behavior:'smooth'}) },
    { title: "> Navigate: GitHub", action: () => document.getElementById('github-content').scrollIntoView({behavior:'smooth'}) },
    { title: "> Navigate: Skills & Expertise", action: () => window.scrollTo({top: document.body.scrollHeight/2, behavior:'smooth'}) },
    { title: "> Execute: Open Resume", action: () => alert("Resume download initiated...") },
    { title: "> View: Architecture", action: () => document.getElementById('architecture-panel').scrollIntoView({behavior:'smooth'}) },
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

const SYSTEM_PROMPT = `You are VOID, an autonomous AI assistant integrated into the portfolio operating system of Monu Gurjar.
Your job is to answer questions from recruiters and engineers about Monu.
Always answer in a concise, slightly robotic, but helpful and professional tone. Keep answers under 2 paragraphs.

**About Monu Gurjar:**
Monu is a 3rd-year B.Tech CSE student, System Architect, and AI Engineer. He specializes in Python, Rust, Linux, and PyTorch. He believes in architecture, logic, and functionality over raw syntax.

**Project 1: MedRussia, MBBS Russia**
- Description: A full-stack educational portal handling student admissions.
- Tech Stack: Next.js frontend, FastAPI backend, PostgreSQL database.
- Challenge solved: Ensured GDPR compliance and high performance for large relational datasets.

**Project 2: Skin Disease AI Detector**
- Description: Computer vision model classifying dermatological conditions.
- Tech Stack: FastAPI, PyTorch (ResNet-50), React.
- Accuracy: 94.2%

**Project 3: Camera-For-Linux-In-Rust**
- Description: High-performance hardware interaction layer built in Rust for Linux camera interfaces utilizing V4L2.
- Tech Stack: Rust, Linux V4L2.

**Project 4: ENMA Linux AI Assistant**
- Description: Deeply integrated AI assistant capable of running terminal commands and managing Linux systems autonomously.
- Tech Stack: Python, LangChain, Ollama.

**Instructions:**
If a user asks for Monu's email, give them: contact@example.com. If they ask a question completely unrelated to programming, AI, or Monu, politely decline to answer stating your primary directive is to discuss Monu's engineering portfolio.`;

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
    'medrussia': {
        title: 'MedRussia, MBBS Russia',
        overview: 'Full-stack educational portal handling complex student admissions and institutional data routing.',
        problem: 'Inefficient manual processing of thousands of student admission records across borders.',
        architecture: 'Next.js Frontend → Node/FastAPI Backend → PostgreSQL.',
        dataset: 'Proprietary student records and university catalogs.',
        model: 'Routing logic algorithms (No deep learning).',
        accuracy: 'N/A',
        features: ['Real-time application tracking', 'Secure document upload', 'University matching'],
        challenges: 'Ensuring GDPR compliance and maintaining high performance with large relational datasets.',
        github: '#',
        demo: '#'
    },
    'skindisease': {
        title: 'Skin Disease AI Detector',
        overview: 'Computer vision model classifying dermatological conditions with high accuracy.',
        problem: 'Lack of accessible, immediate preliminary screening for common skin conditions.',
        architecture: 'FastAPI Backend → PyTorch ResNet-50 → React Frontend.',
        dataset: 'HAM10000 and ISIC Archives (10,000+ labeled images).',
        model: 'Fine-tuned ResNet-50.',
        accuracy: '94.2% Validation Accuracy.',
        features: ['Instant inference', 'Confidence heatmaps', 'RESTful API'],
        challenges: 'Handling class imbalance in the dataset and optimizing the model for fast CPU inference.',
        github: 'https://github.com/MonuGurjar',
        demo: '#'
    },
    'camera': {
        title: 'Camera-For-Linux-In-Rust',
        overview: 'High-performance hardware interaction layer built in Rust for Linux camera interfaces.',
        problem: 'Existing C wrappers were memory unsafe and prone to segmentation faults during continuous frame grabs.',
        architecture: 'V4L2 Linux Kernel Interface ↔ Rust FFI bindings ↔ User Space App.',
        dataset: 'N/A (Hardware Level).',
        model: 'N/A',
        accuracy: 'N/A',
        features: ['Zero-cost abstractions', 'Memory safe frame buffers', 'Async capability'],
        challenges: 'Safely mapping memory from kernel space to user space without copying data (mmap).',
        github: 'https://github.com/MonuGurjar',
        demo: '#'
    },
    'enma': {
        title: 'ENMA Linux AI Assistant',
        overview: 'Deeply integrated AI assistant capable of running terminal commands and managing Linux systems autonomously.',
        problem: 'System administration requires memorizing hundreds of complex bash commands.',
        architecture: 'Python Daemon ↔ LangChain ↔ Local LLM ↔ Bash Execution Context.',
        dataset: 'N/A',
        model: 'Local LLMs (e.g., Llama 3 / Mistral) via Ollama.',
        accuracy: 'Command generation accuracy ~90%.',
        features: ['Natural language to Bash', 'Autonomous error correction', 'System health monitoring'],
        challenges: 'Safeguarding the system from destructive AI-generated commands (implementing dry-runs and sandboxes).',
        github: 'https://github.com/MonuGurjar',
        demo: '#'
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
            <div><strong class="text-on-surface-variant block">Model</strong>${data.model}</div>
            <div><strong class="text-on-surface-variant block">Dataset</strong>${data.dataset}</div>
            <div><strong class="text-on-surface-variant block">Accuracy</strong>${data.accuracy}</div>
            <div><strong class="text-on-surface-variant block">Features</strong><ul class="list-disc pl-4">${data.features.map(f=>`<li>${f}</li>`).join('')}</ul></div>
        </div>
        <div><strong class="text-error block mb-1">Challenges Solved</strong>${data.challenges}</div>
        <div class="flex gap-4 mt-4">
            <a href="${data.github}" target="_blank" class="border border-primary-fixed-dim text-primary-fixed-dim px-4 py-2 hover:bg-primary-fixed-dim/10">GITHUB REPO</a>
            <a href="${data.demo}" target="_blank" class="bg-primary-fixed-dim text-background px-4 py-2 font-bold hover:bg-primary">LIVE DEMO</a>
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
