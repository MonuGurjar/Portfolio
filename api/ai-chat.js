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
