"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { rand } from "@/lib/random";
import Burst from "../effects/Burst";
import Section from "../Section";

function Tier({ className, from, to }: { className: string; from: string; to: string }) {
  return (
    <div className={`relative mx-auto ${className}`}>
      <div className="absolute inset-0 rounded-b-[50%_28px]" style={{ background: `linear-gradient(90deg, ${to}, ${from} 35%, ${from} 60%, ${to})` }} />
      <div className="absolute inset-x-0 -top-5 h-10 rounded-[50%]" style={{ background: "linear-gradient(#fff7fb, #ffd9ea)" }} />
      <div className="absolute inset-x-0 top-2 flex justify-between px-1">
        {Array.from({ length: 11 }, (_, i) => <i key={i} className="w-[7%] rounded-b-full bg-[#fff0f7]" style={{ height: 14 + rand(i, 2) * 20 }} />)}
      </div>
      <div className="absolute inset-x-3 bottom-3 flex justify-between">
        {Array.from({ length: 9 }, (_, i) => <i key={i} className="h-2 w-2 rounded-full bg-gold shadow-[0_0_8px_#ffd98a]" />)}
      </div>
    </div>
  );
}

export default function Cake({ wish }: { wish: string }) {
  const [wished, setWished] = useState(false);
  return (
    <Section id="cake" kicker="Close your eyes" title="Make a Wish, Birthday Girl">
      <div className="relative mx-auto max-w-lg">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {Array.from({ length: 16 }, (_, i) => <span key={i} className="rise absolute bottom-24 text-gold" style={{ left: `${rand(i, 6) * 95}%`, animationDuration: `${5 + rand(i, 7) * 5}s`, animationDelay: `-${rand(i, 8) * 8}s` }}>✦</span>)}
        </div>
        <div role="img" aria-label={wished ? "Birthday cake, candles blown out" : "Birthday cake with five lit candles"} className="relative mx-auto w-full max-w-80 pt-4">
          <div className="relative z-10 mx-auto flex w-40 justify-between">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="relative flex h-24 flex-col items-center justify-end">
                <motion.div className="absolute top-1" initial={false} animate={{ opacity: wished ? 0 : 1, scale: wished ? 0 : 1 }} transition={{ delay: wished ? i * 0.18 : 0 }}>
                  <div className="flame h-7 w-4 rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-gradient-to-t from-[#ff8a3d] via-[#ffd45e] to-[#fffbe6] shadow-[0_0_24px_8px_rgb(255_196_90/.55)]" />
                </motion.div>
                {wished && <motion.span className="absolute top-2 h-3 w-3 rounded-full bg-silver blur-[3px]" initial={{ opacity: 0, y: 0 }} animate={{ opacity: [0, 0.8, 0], y: -45, scale: 2.5 }} transition={{ delay: i * 0.18, duration: 1.8 }} />}
                <div className="h-14 w-3 rounded-sm" style={{ background: "repeating-linear-gradient(45deg,#fff 0 5px,#b9a0ee 5px 10px)" }} />
              </div>
            ))}
          </div>
          <Tier className="-mt-1 h-20 w-[62%]" from="#f7a8cb" to="#b8628f" />
          <Tier className="h-24 w-[85%]" from="#bda0ee" to="#6f4fa8" />
          <Tier className="h-24 w-full" from="#e8b4a2" to="#9c6577" />
          <div className="mx-auto -mt-1 h-6 w-[112%] -translate-x-[5.4%] rounded-[50%] bg-gradient-to-b from-silver to-[#8c86ad] shadow-[0_20px_50px_rgb(255_217_138/.35)]" />
        </div>
      </div>

      <div className="mt-12 text-center">
        <button className="btn-magic" onClick={() => setWished(!wished)}>{wished ? "Light the candles again" : "Make A Birthday Wish ✨"}</button>
        <div aria-live="polite">
          {wished && (
            <motion.p initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1 }} className="glass serif mx-auto mt-8 max-w-xl rounded-3xl p-7 text-2xl italic text-balance">{wish}</motion.p>
          )}
        </div>
      </div>
      {wished && <Burst mode="confetti" className="!fixed inset-0 z-30" />}
    </Section>
  );
}
