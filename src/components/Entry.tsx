"use client";
import Gold from "./Gold";
import { motion } from "framer-motion";
import type { Content } from "@/data/birthday-content";
import { Castle, Moon } from "./effects/Scenery";

export default function Entry({ content, entering, onEnter }: { content: Content; entering: boolean; onEnter: () => void }) {
  const fade = (delay: number) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 1.4 } });
  return (
    <motion.div role="dialog" aria-modal="true" aria-label="Welcome" className="fixed inset-0 z-40 overflow-y-auto overflow-x-hidden" exit={{ opacity: 0, scale: 1.12 }} transition={{ duration: 1.2 }}>
      <Moon className="right-[10%] top-[7%] h-16 w-16 sm:h-24 sm:w-24" />
      <motion.div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0" initial={false} animate={{ opacity: entering ? 1 : 0, y: entering ? 0 : 140 }} transition={{ duration: 1.8, ease: "easeOut" }}>
        <Castle className="mx-auto max-h-[60vh] w-full max-w-4xl" />
      </motion.div>
      <motion.div className="relative flex min-h-full flex-col items-center justify-center gap-8 px-6 py-16 text-center" animate={{ opacity: entering ? 0 : 1 }} transition={{ duration: 0.8 }}>
        <motion.p {...fade(0.4)} className="serif max-w-2xl text-2xl italic leading-relaxed text-silver text-balance sm:text-4xl">{content.entry.line1}</motion.p>
        <motion.p {...fade(2.4)} className="serif max-w-2xl leading-snug pb-1 text-3xl font-semibold text-balance sm:text-5xl"><Gold text={content.entry.line2} /></motion.p>
        <motion.div {...fade(3.6)}>
          <button onClick={onEnter} disabled={entering} className="btn-magic uppercase">{content.entry.button}</button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
