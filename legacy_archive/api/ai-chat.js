const { createClient } = require('@supabase/supabase-js');
const Groq = require('groq-sdk');

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
// Initialize Supabase only if keys are present (prevents crash during local dev without .env)
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

// Safely initialize Groq so it doesn't crash the server if the key is missing
let groq = null;
if (process.env.GROQ_API_KEY) {
    groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
}

// We keep the system prompt here securely in the backend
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
   - Directly controls kernel sysfs, WMI, and Embedded Controller (EC) for custom fan curves, power modes (Quiet, Default, Performance, Turbo), and battery longevity (80% charge threshold).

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

module.exports = async (req, res) => {
    // Enable CORS for testing if needed
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { message, conversation_id } = req.body;

        if (!message || !conversation_id) {
            return res.status(400).json({ error: 'Missing message or conversation_id' });
        }

        if (!groq) {
            return res.status(500).json({ error: 'GROQ_API_KEY environment variable is missing on the server.' });
        }

        // 1. Call Groq AI
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: message }
            ],
            model: "llama-3.1-8b-instant", // Updated to the currently supported Groq model
            temperature: 0.7,
            max_tokens: 1024,
        });

        const aiResponse = chatCompletion.choices[0]?.message?.content || "VOID SYSTEM ERROR: No response generated.";

        // 2. Log to Supabase (if configured)
        if (supabase) {
            const { error } = await supabase
                .from('void_chats')
                .insert([
                    { 
                        conversation_id: conversation_id, 
                        user_message: message, 
                        ai_response: aiResponse 
                    }
                ]);

            if (error) {
                console.error("Supabase insert error:", error);
            }
        } else {
            console.warn("Supabase not configured. Skipping log.");
        }

        // 3. Return response to frontend
        return res.status(200).json({ reply: aiResponse });

    } catch (error) {
        console.error("AI Chat Error:", error);
        return res.status(500).json({ error: 'Internal Server Error', details: error.message });
    }
};
