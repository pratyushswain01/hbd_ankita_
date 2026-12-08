"use client";
import { useEffect, useRef } from "react";

/** One lightweight canvas for stars, fireflies and petals behind the whole page. */
export default function Sky({ petals, warp }: { petals: boolean; warp: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const state = useRef({ petals, warp });
  useEffect(() => { state.current = { petals, warp }; }, [petals, warp]);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;
    const small = innerWidth < 640;
    const r = Math.random;
    const stars = Array.from({ length: small ? 90 : 190 }, () => ({ x: r(), y: r(), s: r() * 1.4 + 0.3, p: r() * 6.28 }));
    const flies = Array.from({ length: small ? 14 : 28 }, () => ({ x: r(), y: 0.35 + r() * 0.65, p: r() * 6.28 }));
    const leaves = Array.from({ length: small ? 16 : 30 }, () => ({ x: r(), y: r(), s: 4 + r() * 6, v: 0.0004 + r() * 0.0007, p: r() * 6.28 }));

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (state.current.warp) { // stars rush outward during the entrance
          s.x = 0.5 + (s.x - 0.5) * 1.035; s.y = 0.5 + (s.y - 0.5) * 1.035;
          if (s.x < 0 || s.x > 1 || s.y < 0 || s.y > 1) { s.x = 0.3 + r() * 0.4; s.y = 0.3 + r() * 0.4; }
        }
        ctx.globalAlpha = 0.45 + 0.55 * Math.abs(Math.sin(t / 1400 + s.p));
        ctx.fillStyle = "#fff6e0";
        ctx.beginPath(); ctx.arc(s.x * w, s.y * h, s.s * (state.current.warp ? 1.8 : 1), 0, 7); ctx.fill();
      }
      for (const f of flies) {
        const x = f.x * w + Math.sin(t / 2600 + f.p) * 36;
        const y = f.y * h + Math.cos(t / 3100 + f.p) * 28;
        ctx.globalAlpha = 0.35 + 0.5 * Math.abs(Math.sin(t / 900 + f.p));
        const g = ctx.createRadialGradient(x, y, 0, x, y, 9);
        g.addColorStop(0, "#fff3b0"); g.addColorStop(1, "rgba(255,217,138,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill();
      }
      if (state.current.petals) {
        ctx.globalAlpha = 0.75;
        for (const p of leaves) {
          p.y += p.v; if (p.y > 1.05) { p.y = -0.05; p.x = r(); }
          ctx.save();
          ctx.translate(p.x * w + Math.sin(t / 1500 + p.p) * 30, p.y * h);
          ctx.rotate(t / 1800 + p.p);
          ctx.fillStyle = p.p > 3 ? "#ffb3d1" : "#e3c4ff";
          ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, 7); ctx.fill();
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => { draw(still ? t * 0.45 : t); raf = requestAnimationFrame(loop); };
    resize();
    addEventListener("resize", resize);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full" />;
}
