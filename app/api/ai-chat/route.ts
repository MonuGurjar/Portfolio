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
1. CoreX (Web, Android, Linux, Windows):
   - Cross-platform real-time messaging ecosystem blending Telegram's broadcast speed with WhatsApp's status stories.
   - Live URL: https://corex.voidcore.me (Android APK: https://t.me/CoreX_By_VoidCore)
   - Stack: React 18 + Vite (Web), Native Kotlin (Android), C + GTK+ 3.0 / WebKitGTK 4.1 (Linux), Windows Desktop, and CoreX-Server (TypeScript, Express, Socket.IO, Drizzle ORM, PostgreSQL, Redis, AWS S3).

2. search-engine / VoidCore (Privacy-First Search Engine):
   - Zero-knowledge minimalist search engine powered by React 19, TypeScript, Vite, Tailwind CSS v4, Vercel Serverless Functions, and Aiven OpenSearch with Okapi BM25 multi-field statistical ranking.
   - Live URL: https://voidcore.me

3. VOID Crawler (Indexing Control Console):
   - Decoupled internal engineering console for VOID Search with 5 URL scope presets, live metadata/Open Graph harvesting, server-side Gemini Flash AI enrichment, and 8-thread Python worker telemetry.
   - Live URL: https://crawler-blond-rho.vercel.app

4. AcerX-Nitro-Sense (Linux Hardware Management Suite):
   - Open-source NitroSense alternative for Acer Nitro V 15 & Predator laptops under Linux.
   - Unites the Linuwu-Sense ACPI/WMI kernel driver, a privileged Rust hardware daemon (void-controld), and a Tauri v2 + React 19 desktop interface.

5. VOID Linux AI Assistant (Autonomous Desktop Agent):
   - Privacy-first, local-first AI assistant for Arch & Garuda Linux executing autonomous Bash commands via local LLMs (Ollama / vLLM) with streaming SSE and dark glassmorphism UI.

6. MedRussia (Web & Android):
   - NMC FMGL-compliant MBBS admissions & university governance platform for Indian students in Russia across React 19 + Supabase web and native Kotlin 2.0 + Jetpack Compose Android.
   - Live URL: https://medrussia.voidcore.me

7. PlacementAI (Web & Android):
   - Gemini 2.5 AI career & placement preparation ecosystem with PDF/DOCX/TXT ATS scoring, company roadmaps, and mock interviews across Next.js 16 + MongoDB web and Kotlin 2.x + SpeechRecognizer Android.
   - Live URL: https://placement.voidcore.me (Android APK: https://github.com/MonuGurjar/placement-ai-android)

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
        reply: `[VOID Engine Local Simulation]: I received your query regarding "${message}". Monu Gurjar (Unknown Kernel) builds cross-platform ecosystems (CoreX across Web/Android/Linux/Windows, MedRussia, PlacementAI), privacy-first search & crawler infrastructure (VoidCore OpenSearch BM25, VOID Crawler), and Linux/AI systems (AcerX-Nitro-Sense, VOID Linux AI Assistant). Explore his GitHub at https://github.com/MonuGurjar.`,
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
