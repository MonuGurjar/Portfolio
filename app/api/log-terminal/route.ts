import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

export async function POST(req: Request) {
  try {
    const { command, session_id } = await req.json();

    if (!command || !session_id) {
      return NextResponse.json({ error: "Missing command or session_id" }, { status: 400 });
    }

    if (supabase) {
      const { error } = await supabase.from("terminal_logs").insert([
        {
          session_id,
          command,
        },
      ]);

      if (error) {
        console.error("Supabase insert error:", error);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Terminal Log Error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
