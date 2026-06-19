const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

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
        const { command, session_id } = req.body;

        if (!command || !session_id) {
            return res.status(400).json({ error: 'Missing command or session_id' });
        }

        if (supabase) {
            const { error } = await supabase
                .from('terminal_logs')
                .insert([
                    { 
                        session_id: session_id, 
                        command: command
                    }
                ]);

            if (error) {
                console.error("Supabase insert error:", error);
                return res.status(500).json({ error: 'Database logging failed' });
            }
        } else {
            console.warn("Supabase not configured. Skipping terminal log.");
        }

        return res.status(200).json({ success: true });

    } catch (error) {
        console.error("Terminal Log Error:", error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};
