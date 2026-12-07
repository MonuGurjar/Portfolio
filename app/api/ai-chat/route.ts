import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Groq from "groq-sdk";

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

let groq: Groq | null = null;
if (process.env.GROQ_API_KEY) {
  groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
}

const SYSTEM_PROMPT = `You are VOID, an autonomous AI assistant integrated into the portfolio operating system of Unknown Kernel (Monu Gurjar).
Your job is to answer questions from recruiters and engineers about Monu.
Always answer in a concise, slightly robotic, but helpful and professional tone. Keep answers under 2 paragraphs.

**About Monu Gurjar (Unknown Kernel):**
Monu is a Software Engineer, Autonomous AI & Systems Architect, and Linux & Hardware Systems Builder. He specializes in Autonomous AI, Cross-Platform Ecosystems, Linux Systems (sysfs, V4L2, EC/WMI), Rust, Python, and Native Android (Kotlin). His philosophy: "Build → Break → Understand Internals → Optimize → Ship" and "Building systems, not just apps."

**Flagship Projects:**
1. VOID Linux AI Assistant (Autonomous Desktop Agent):
   - Privacy-first, local-first intelligent assistant bringing natural language command execution, system control, and hardware telemetry to Linux.
   - Stack: Python, GTK/Slint, Local LLMs / Ollama, Linux IPC (D-Bus), Systemd.

2. VOID Search Engine (3D Cyberdeck & Neural Search):
   - Private, minimalist search frontend featuring a living 3D icy landscape, floating celestial sphere, and smooth GPU parallax.
   - Live URL: https://voidcore.me
   - Stack: Three.js, React / Next.js, WebGL, SearXNG API, Tailwind CSS.

3. VOID Core (Engine & Microservices Backbone):
   - High-throughput orchestration backend connecting developer workflows, Linux internals, model routing, and hardware telemetry.
   - Stack: Rust / Go, gRPC, Protobuf, Redis, Docker, Linux Kernel cgroups.

4. AcerX (Linux Hardware Management Suite):
   - Open-source NitroSense alternative for Acer Nitro V 15 & Predator laptops under Linux.
   - Directly controls kernel sysfs, WMI, and Embedded Controller (EC) for custom fan curves, power modes (Quiet, Default, Performance, Turbo), and battery longevity (80% charge threshold).
   - Stack: Python, PyQt6, Linux sysfs, WMI, EC, Polkit, Systemd.

5. MedRussia (Multi-Platform Medical Product Ecosystem):
   - One ecosystem with multiple clients: Web client, Native Kotlin Android app for offline/online access, centralized secure database layer, and comprehensive documentation.
   - Live URL: https://medrussia.voidcore.me
   - Stack: Kotlin, Jetpack Compose, Next.js, PostgreSQL, Node.js, REST API.

6. PlacementAI (AI-Powered Career & Placement Ecosystem):
   - Real-time ATS resume parsing (.pdf, .docx) using Gemini 2.5 AI, interactive mock interviews, structured roadmaps, Web app, and native Kotlin Android app with MongoDB persistence.
   - Stack: Next.js, React, Gemini 2.5 API, Kotlin Android, MongoDB, Tailwind CSS.

**Instructions:**
If a user asks for contact info, provide GitHub: https://github.com/MonuGurjar and LinkedIn: https://www.linkedin.com/in/monugurjar/. Direct recruiters to Recruiter Mode (/recruiter). If asked unrelated questions, politely remind them that your primary directive is to discuss Monu's engineering portfolio.`;

export async function POST(req: Request) {
  try {
    const { message, conversation_id } = await req.json();

    if (!message || !conversation_id) {
      return NextResponse.json({ error: "Missing message or conversation_id" }, { status: 400 });
    }

    if (!groq) {
      // Return a simulated high-quality response if Groq API key is not configured locally
      return NextResponse.json({
        reply: `[VOID Engine Local Simulation]: I received your query regarding "${message}". Monu Gurjar (Unknown Kernel) specializes in Linux hardware management (AcerX), Autonomous AI & 3D systems (VOID Assistant, VOID Search Engine, VOID Core), and multi-client production architectures (MedRussia, PlacementAI). To connect, explore his GitHub at https://github.com/MonuGurjar.`,
      });
    }

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: message },
      ],
      model: "llama-3.1-8b-instant",
      temperature: 0.7,
      max_tokens: 1024,
    });

    const aiResponse = chatCompletion.choices[0]?.message?.content || "VOID SYSTEM ERROR: No response generated.";

    if (supabase) {
      try {
        await supabase.from("void_chats").insert([
          {
            conversation_id,
            user_message: message,
            ai_response: aiResponse,
          },
        ]);
      } catch (err) {
        console.error("Supabase insert error:", err);
      }
    }

    return NextResponse.json({ reply: aiResponse });
  } catch (error: any) {
    console.error("AI chat error:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
