"use client";
import Gold from "../Gold";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import type { Content } from "@/data/birthday-content";
import { rand } from "@/lib/random";
import Burst from "../effects/Burst";
import { Butterflies, Castle, Moon } from "../effects/Scenery";

export default function Finale({ final, onReplay }: { final: Content["final"]; onReplay: () => void }) {
  const show = (delay: number) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay, duration: 1.2 } });
  return (
    <section id="finale" className="relative flex min-h-svh flex-col items-center overflow-hidden px-5 pt-28 text-center">
      <Burst mode="fireworks" className="absolute inset-0" />
      <Moon className="left-[8%] top-[10%] h-14 w-14 sm:h-24 sm:w-24" />
      <Butterflies count={7} />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img src="/images/animated-tulip.svg" alt="" className="absolute bottom-[22%] left-[5%] h-28 w-20 opacity-75" />
        <img src="/images/animated-evil-eye.svg" alt="" className="absolute right-[6%] top-[26%] h-16 w-24 opacity-70" />
        {Array.from({ length: 14 }, (_, i) => <span key={i} className="rise absolute bottom-0" style={{ left: `${rand(i, 11) * 94}%`, fontSize: 14 + rand(i, 12) * 18, animationDuration: `${7 + rand(i, 13) * 6}s`, animationDelay: `-${rand(i, 14) * 10}s` }}>{i % 2 ? "✧" : "❀"}</span>)}
      </div>
      <div className="relative z-10 mt-[6vh]">
        <motion.h2 {...show(0)} className="serif mx-auto max-w-3xl text-4xl italic leading-snug text-balance drop-shadow-[0_0_20px_#130a2a] sm:text-6xl">{final.line}</motion.h2>
        <motion.p {...show(1)} className="serif mt-8 pb-2 text-4xl font-semibold sm:text-6xl"><Gold text={final.greeting} /></motion.p>
        <motion.div {...show(1.6)}>
          <button onClick={onReplay} className="btn-magic mt-8 inline-flex items-center gap-2"><RotateCcw size={18} aria-hidden /> Replay the magic</button>
        </motion.div>
      </div>
      <Castle className="relative mt-auto h-auto w-full max-w-3xl" />
      <p className="script relative w-full bg-midnight pb-28 pt-4 text-2xl text-pink">{final.signature}</p>
    </section>
  );
}
