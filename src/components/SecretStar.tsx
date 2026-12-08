"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const NEEDED = 5;

export default function SecretStar({ message }: { message: string }) {
  const [taps, setTaps] = useState(0);
  const found = taps >= NEEDED;
  return (
    <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center px-5">
      <button onClick={() => setTaps((t) => t + 1)} aria-label="A tiny glowing star" className="grid h-12 w-12 cursor-pointer place-items-center">
        <span className="pulse-glow inline-block text-gold" style={{ fontSize: 14 + Math.min(taps, NEEDED) * 4 }}>★</span>
      </button>
      <div aria-live="polite" className="text-center">
        {taps > 1 && !found && <p className="text-xs text-lilac">The star is waking up…</p>}
        <AnimatePresence>
          {found && (
            <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="glass mt-3 rounded-3xl p-6">
              <p className="script text-2xl">{message}</p>
              <button onClick={() => setTaps(0)} className="mt-2 min-h-11 cursor-pointer text-sm text-lilac underline">Keep our secret</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
