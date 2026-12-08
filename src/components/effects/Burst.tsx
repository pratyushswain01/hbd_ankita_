"use client";
import { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number; life: number; color: string; size: number; square: boolean; spin: number };
const COLORS = ["#ffd98a", "#ffb3d1", "#cdb8f5", "#b9d8ff", "#ffffff", "#e8b4a2"];

/** confetti: one celebration. fireworks: repeats while visible on screen. */
export default function Burst({ mode, className }: { mode: "confetti" | "fireworks"; className: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let parts: P[] = [], raf = 0, last = -2000, visible = true;
    const r = Math.random;
    const size = () => {
      canvas.width = canvas.clientWidth * dpr; canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();

    const explode = (x: number, y: number, n: number, speed: number, color?: string, square = false) => {
      for (let i = 0; i < n; i++) {
        const a = r() * 6.283, v = speed * (0.35 + r() * 0.65);
        parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (square ? 3 : 0), life: 1,
          color: color ?? COLORS[Math.floor(r() * COLORS.length)], size: square ? 4 + r() * 5 : 1.5 + r() * 2, square, spin: r() * 6 });
      }
    };

    if (mode === "confetti") {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      explode(w / 2, h * 0.5, 130, 9, undefined, true);
      explode(w / 2, h * 0.38, 90, 5, "#ffd98a");
    }

    const loop = (t: number) => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      if (mode === "fireworks" && visible && t - last > 900) {
        last = t;
        explode(w * (0.12 + r() * 0.76), h * (0.08 + r() * 0.42), 55, 4.2, COLORS[Math.floor(r() * COLORS.length)]);
      }
      parts = parts.filter((p) => p.life > 0);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.98; p.vy = p.vy * 0.98 + (p.square ? 0.17 : 0.04);
        p.life -= p.square ? 0.006 : 0.014; p.spin += 0.15;
        ctx.globalAlpha = Math.max(p.life, 0); ctx.fillStyle = p.color;
        if (p.square) ctx.fillRect(p.x, p.y, p.size, p.size * Math.abs(Math.sin(p.spin)));
        else { ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 7); ctx.fill(); }
      }
      if (mode === "fireworks" || parts.length) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    addEventListener("resize", size);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size); };
  }, [mode]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none h-full w-full ${className}`} />;
}
