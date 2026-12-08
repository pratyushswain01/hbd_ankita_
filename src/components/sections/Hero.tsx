"use client";
import Gold from "../Gold";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Butterflies, Castle, Clouds, Moon } from "../effects/Scenery";

function Countdown({ date }: { date: string }) {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    const target = new Date(`${date}T00:00:00`).getTime();
    const tick = () => setLeft(Math.max(0, target - Date.now()) || 0);
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [date]);
  if (!left) return null;
  const s = Math.floor(left / 1000);
  const parts = [["days", Math.floor(s / 86400)], ["hours", Math.floor(s / 3600) % 24], ["mins", Math.floor(s / 60) % 60], ["secs", s % 60]];
  return (
    <div className="mt-8" role="timer" aria-label="Time until the birthday">
      <p className="script text-xl text-pink">The magic begins in</p>
      <div className="mt-2 flex justify-center gap-2 sm:gap-3">
        {parts.map(([label, n]) => (
          <div key={label} className="glass w-17 rounded-2xl py-2 sm:w-20">
            <div className="serif text-3xl text-gold">{n}</div>
            <div className="text-xs text-lilac">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero({ title, subtitle, date, show }: { title: string; subtitle: string; date: string; show: boolean }) {
  return (
    <section id="home" className="relative flex min-h-svh flex-col items-center overflow-hidden px-5 pt-28 text-center">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "linear-gradient(180deg, rgba(19,10,42,.45), rgba(19,10,42,.82)), url('/api/photo/ankita-featured.webp')" }} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 bg-gradient-to-b from-[#130a2a]/30 via-transparent to-[#130a2a]/90" />
      <Clouds />
      <Moon className="right-[7%] top-[11%] h-20 w-20 sm:h-32 sm:w-32" />
      <Butterflies count={6} />
      <motion.div className="relative z-10 mt-[9vh]" initial={false} animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }} transition={{ duration: 1.4, delay: 0.3 }}>
        <h1 className="serif mx-auto max-w-3xl pb-2 text-5xl font-semibold uppercase leading-[1.1] text-balance sm:text-7xl lg:text-8xl"><Gold text={title} /></h1>
        <p className="serif mx-auto mt-5 max-w-xl text-xl italic text-silver text-balance sm:text-2xl">{subtitle}</p>
        {date && <Countdown date={date} />}
        <a href="#dedication" className="btn-magic mt-9 inline-block">Begin the journey</a>
      </motion.div>
      <Castle className="relative mt-auto h-auto w-full max-w-4xl" />
    </section>
  );
}
