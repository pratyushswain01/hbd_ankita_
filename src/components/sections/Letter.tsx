"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Butterflies } from "../effects/Scenery";
import Section from "../Section";

export default function Letter({ text }: { text: string }) {
  const [stage, setStage] = useState<"closed" | "opening" | "open">("closed");
  const [count, setCount] = useState(0);
  const chars = Array.from(text); // keeps emoji whole

  useEffect(() => {
    if (stage !== "opening") return;
    const t = setTimeout(() => setStage("open"), 1100);
    return () => clearTimeout(t);
  }, [stage]);

  useEffect(() => {
    if (stage !== "open" || count >= chars.length) return;
    const pause = /[.,!?\n]/.test(chars[count - 1] ?? "") ? 110 : 12;
    const t = setTimeout(() => setCount((c) => c + 1), pause);
    return () => clearTimeout(t);
  }, [stage, count, chars]);

  return (
    <Section id="letter" kicker="Sealed with love" title="A Little Letter From My Heart">
      <div className="relative">
        <Butterflies count={3} />
        {stage !== "open" ? (
          <div className="float relative mx-auto w-full max-w-sm text-center">
            <button onClick={() => setStage("opening")} aria-label="Open the letter" className="relative block aspect-[3/2] w-full cursor-pointer [perspective:900px]">
              <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#f6d4e4] to-[#d5c2f4] shadow-[0_0_60px_rgb(255_179_209/.45)]" />
              <motion.span className="absolute inset-x-[8%] top-[10%] h-[70%] rounded-md bg-[#fffaf0]" animate={{ y: stage === "opening" ? "-45%" : "0%" }} transition={{ delay: 0.5, duration: 0.6 }} />
              <span className="absolute inset-0 rounded-xl bg-gradient-to-t from-[#e9bfd8] to-[#f3d9ea] [clip-path:polygon(0_0,50%_56%,100%_0,100%_100%,0_100%)]" />
              <motion.span className="absolute inset-x-0 top-0 h-[58%] origin-top bg-gradient-to-b from-[#c9aeee] to-[#e6c3e0] [clip-path:polygon(0_0,100%_0,50%_100%)]" animate={{ rotateX: stage === "opening" ? 180 : 0 }} transition={{ duration: 0.6 }} />
              {stage === "closed" && <span aria-hidden className="absolute left-1/2 top-[56%] grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-[#d9718f] to-[#8e2f5c] shadow-lg"><span className="block h-5 w-5 rotate-45 rounded-sm bg-[#fff1f6]" /></span>}
            </button>
            <p className="script mt-5 text-2xl text-pink">Tap the envelope</p>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 50, rotateX: 25 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.9 }} className="relative mx-auto max-w-2xl rounded-lg bg-[#fff8ec] p-3 text-[#40244f] shadow-[0_0_70px_rgb(255_217_138/.35)]">
            <div tabIndex={0} role="region" aria-label="Letter" className="max-h-[65svh] overflow-y-auto rounded border border-rose/60 px-5 py-8 sm:px-10">
              <p className="sr-only">{text}</p>
              <p aria-hidden className="script whitespace-pre-wrap text-[1.45rem] leading-relaxed sm:text-[1.7rem]">
                {chars.slice(0, count).join("")}
                <span className="invisible">{chars.slice(count).join("")}</span>
              </p>
            </div>
            <div className="flex justify-center gap-6 pt-2 text-sm font-bold">
              {count < chars.length
                ? <button className="min-h-11 cursor-pointer" onClick={() => setCount(chars.length)}>Show whole letter</button>
                : <button className="min-h-11 cursor-pointer" onClick={() => setCount(0)}>Write it again</button>}
              <button className="min-h-11 cursor-pointer" onClick={() => { setStage("closed"); setCount(0); }}>Seal it again</button>
            </div>
          </motion.div>
        )}
      </div>
    </Section>
  );
}
