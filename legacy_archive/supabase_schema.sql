-- Enable the uuid-ossp extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table to store AI Chat history
CREATE TABLE IF NOT EXISTS void_chats (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id VARCHAR(100) NOT NULL, -- Used to group messages from the same session
    user_message TEXT NOT NULL,
    ai_response TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table to store Terminal Commands
CREATE TABLE IF NOT EXISTS terminal_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id VARCHAR(100) NOT NULL, -- Ties back to the visitor's session
    command TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Optional: Add Row Level Security (RLS)
-- Since we are inserting data via a secure serverless function (Vercel Backend)
-- that uses the SERVICE_ROLE key or ANON key, we don't necessarily need RLS 
-- if the frontend never touches the database directly.
-- But it's good practice to enable it and allow inserts.
ALTER TABLE void_chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE terminal_logs ENABLE ROW LEVEL SECURITY;

-- Allow inserts from authenticated/anon roles (if using anon key in backend)
CREATE POLICY "Allow inserts on void_chats" ON void_chats FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow inserts on terminal_logs" ON terminal_logs FOR INSERT WITH CHECK (true);
