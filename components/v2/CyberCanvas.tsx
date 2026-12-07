"use client";

import { useEffect, useRef } from "react";

export type CyberFxMode = "neural" | "matrix" | "warp";

interface CyberCanvasProps {
  mode: CyberFxMode;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  hue: string;
}

export default function CyberCanvas({ mode }: CyberCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const scrollRef = useRef(0);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const onScroll = () => {
      scrollRef.current = window.scrollY;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const applySize = () => {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    applySize();
    ctx.clearRect(0, 0, width, height);

    // Neural particles
    const particleCount = Math.min(85, Math.floor((width * height) / 18000));
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.85,
      vy: (Math.random() - 0.5) * 0.85,
      size: Math.random() * 2 + 1,
      hue: i % 3 === 0 ? "#7df4ff" : "#00e639",
    }));

    // Matrix rain columns
    const fontSize = 14;
    let columns = Math.ceil(width / fontSize);
    let drops = Array.from({ length: columns }, () => Math.random() * -50);
    const glyphs = "01ABCDEF$#@%<>/*+=-";

    // Warp stars
    const stars = Array.from({ length: 140 }, () => ({
      x: (Math.random() - 0.5) * width * 1.5,
      y: (Math.random() - 0.5) * height * 1.5,
      z: Math.random() * width,
    }));

    const handleResize = () => {
      applySize();
      const nextColumns = Math.ceil(width / fontSize);
      if (nextColumns > drops.length) {
        const extra = Array.from(
          { length: nextColumns - drops.length },
          () => Math.random() * -50
        );
        drops = [...drops, ...extra];
      } else if (nextColumns < drops.length) {
        drops = drops.slice(0, nextColumns);
      }
      columns = nextColumns;
    };
    window.addEventListener("resize", handleResize);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let gridOffset = 0;

    const render = () => {
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      if (mode === "neural") {
        ctx.fillStyle = "rgba(6, 9, 10, 0.28)";
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dx = mx - p.x;
          const dy = my - p.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 170 && dist > 1) {
            p.vx += (dx / dist) * 0.035;
            p.vy += (dy / dist) * 0.035;
          }

          p.vx *= 0.99;
          p.vy *= 0.99;
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.hue;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const d = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (d < 135) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(0, 230, 57, ${(1 - d / 135) * 0.32})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }

          if (dist < 190) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = `rgba(125, 244, 255, ${(1 - dist / 190) * 0.45})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      } else if (mode === "matrix") {
        ctx.fillStyle = "rgba(5, 8, 7, 0.14)";
        ctx.fillRect(0, 0, width, height);
        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

        for (let i = 0; i < drops.length; i++) {
          const x = i * fontSize;
          const y = drops[i] * fontSize;
          const distToMouse = Math.hypot(x - mx, y - my);
          const char = glyphs[Math.floor(Math.random() * glyphs.length)];

          ctx.fillStyle = distToMouse < 120 ? "#7df4ff" : "#00e639";
          ctx.fillText(char, x, y);

          if (y > height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i] += distToMouse < 120 ? 1.5 : 0.72;
        }
      } else {
        // WARP 3D Perspective Grid + Starfield
        ctx.fillStyle = "rgba(5, 7, 11, 0.35)";
        ctx.fillRect(0, 0, width, height);

        const cx = width / 2 + ((mx > 0 ? mx : width / 2) - width / 2) * 0.08;
        const cy = height * 0.42 + ((my > 0 ? my : height / 2) - height / 2) * 0.05;

        // Stars
        for (const s of stars) {
          s.z -= 4.5;
          if (s.z <= 1) {
            s.z = width;
            s.x = (Math.random() - 0.5) * width * 1.5;
            s.y = (Math.random() - 0.5) * height * 1.5;
          }
          const sx = (s.x / s.z) * width * 0.5 + cx;
          const sy = (s.y / s.z) * height * 0.5 + cy;
          const r = Math.max(0.5, (1 - s.z / width) * 2.5);
          ctx.fillStyle = r > 1.7 ? "#7df4ff" : "#00e639";
          ctx.fillRect(sx, sy, r, r);
        }

        // Perspective Synthwave/Cyber Grid Floor
        const horizonY = height * 0.58;
        ctx.strokeStyle = "rgba(0, 230, 57, 0.22)";
        ctx.lineWidth = 1;

        for (let i = -12; i <= 12; i++) {
          ctx.beginPath();
          ctx.moveTo(cx + i * 24, horizonY);
          ctx.lineTo(cx + i * 190, height);
          ctx.stroke();
        }

        gridOffset = (gridOffset + 1.4) % 40;
        for (let y = 0; y < 12; y++) {
          const progress = (y * 40 + gridOffset) / 480;
          const lineY = horizonY + Math.pow(progress, 1.8) * (height - horizonY);
          ctx.beginPath();
          ctx.moveTo(0, lineY);
          ctx.lineTo(width, lineY);
          ctx.strokeStyle = `rgba(125, 244, 255, ${0.06 + progress * 0.22})`;
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    if (prefersReducedMotion) {
      render();
    } else {
      animationFrameId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
