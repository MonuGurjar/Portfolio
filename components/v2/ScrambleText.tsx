"use client";

import { useEffect, useState } from "react";

interface ScrambleTextProps {
  text: string;
  className?: string;
  speedMs?: number;
  triggerKey?: string | number;
}

const CHARS = "01#@$%&*_/<>[]{}";

export default function ScrambleText({
  text,
  className = "",
  speedMs = 24,
  triggerKey,
}: ScrambleTextProps) {
  const [output, setOutput] = useState(text);

  useEffect(() => {
    let frame = 0;
    const totalFrames = Math.max(12, Math.min(text.length, 32));
    const interval = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const lockedCount = Math.floor(progress * text.length);

      const scrambled = text
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < lockedCount) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setOutput(scrambled);

      if (frame >= totalFrames) {
        setOutput(text);
        clearInterval(interval);
      }
    }, speedMs);

    return () => clearInterval(interval);
  }, [text, speedMs, triggerKey]);

  return <span className={className}>{output}</span>;
}
