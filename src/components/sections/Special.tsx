"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import type { Content } from "@/data/birthday-content";
import Section from "../Section";

export default function Special({ reasons }: { reasons: Content["reasons"] }) {
  const [open, setOpen] = useState<number[]>([]);
  return (
    <Section id="magic" kicker="The magic of you" title="Things That Make You Special">
      <ul className="flex flex-wrap justify-center gap-5">
        {reasons.map((r, i) => {
          const on = open.includes(i);
          return (
            <motion.li key={i} className="w-full sm:w-[calc(50%-.65rem)] lg:w-[calc(33.333%-.9rem)]" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.1, duration: 0.6 }}>
              <button onClick={() => setOpen((o) => (on ? o.filter((x) => x !== i) : [...o, i]))} aria-expanded={on}
                className={`glass flex h-full min-h-56 w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-3xl p-6 text-center transition duration-500 hover:-translate-y-1 hover:shadow-[0_0_40px_rgb(255_179_209/.5)] ${on ? "!border-gold shadow-[0_0_45px_rgb(255_217_138/.45)]" : ""}`}>
                <span aria-hidden className="float flex h-20 items-center justify-center" style={{ animationDelay: `-${i}s` }}>{r.icon === "flower" ? <img src="/images/animated-tulip.svg" alt="" className="h-20 w-16" /> : r.icon === "bindi" ? <img src="/images/animated-evil-eye.svg" alt="" className="h-16 w-24" /> : <span className="serif text-4xl text-gold">{r.icon === "spark" ? "✧" : r.icon === "dove" ? "❀" : "✦"}</span>}</span>
                <span className="serif text-2xl font-semibold">{r.title}</span>
                {on
                  ? <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-silver">{r.message}</motion.span>
                  : <span className="text-xs uppercase tracking-widest text-lilac">Tap to reveal</span>}
              </button>
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}
