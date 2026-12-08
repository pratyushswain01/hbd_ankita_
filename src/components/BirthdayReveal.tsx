"use client";

import { motion } from "framer-motion";

export default function BirthdayReveal({
  entering,
  onContinue,
}: {
  entering: boolean;
  onContinue: () => void;
}) {
  return (
    <motion.section
      role="dialog"
      aria-modal="true"
      aria-labelledby="birthday-reveal-title"
      className="fixed inset-0 z-50 grid min-h-svh place-items-center overflow-y-auto px-5 py-12 text-center"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: entering ? 0 : 1, scale: entering ? 1.04 : 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: entering ? 1.1 : 1.25, ease: "easeOut" }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <img src="/images/animated-evil-eye.svg" alt="" className="absolute left-[8%] top-[17%] h-14 w-20 opacity-80" />
        <img src="/images/animated-tulip.svg" alt="" className="absolute right-[8%] top-[18%] h-24 w-16" />
        <img src="/images/animated-tulip.svg" alt="" className="absolute bottom-[12%] left-[10%] h-20 w-14 opacity-80" />
        <span className="absolute bottom-[18%] right-[12%] text-2xl text-gold twinkle">✧</span>
        <div className="absolute inset-x-0 top-1/2 mx-auto h-72 w-72 -translate-y-1/2 rounded-full bg-fuchsia-300/10 blur-3xl sm:h-96 sm:w-96" />
      </div>

      <motion.div
        className="glass relative w-full max-w-3xl rounded-[2rem] px-6 py-12 sm:px-14 sm:py-16"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: entering ? 0 : 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <motion.div
          aria-hidden
          className="mb-6 text-5xl sm:text-6xl"
          animate={{ y: [0, -9, 0], rotate: [0, -5, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="serif text-5xl text-gold">A little celebration</span>
        </motion.div>

        <p className="script text-2xl text-pink sm:text-3xl">A day made a little more magical</p>
        <h1
          id="birthday-reveal-title"
          className="serif gold-text mt-4 text-5xl font-semibold leading-tight text-balance sm:text-7xl"
        >
          Happy Birthday,
          <span className="block">Ankita!</span>
        </h1>
        <p className="serif mx-auto mt-6 max-w-xl text-lg italic leading-relaxed text-silver sm:text-2xl">
          Today is all about you — your smile, your dreams, and all the lovely things that make you who you are.
        </p>

        <div className="my-8 flex items-center justify-center gap-3 text-pink" aria-hidden>
          <span className="h-px w-12 bg-pink/40" />
          <img src="/images/animated-tulip.svg" alt="" className="h-12 w-9" />
          <span className="h-px w-12 bg-pink/40" />
        </div>

        <p className="serif mb-6 text-xl text-lilac sm:text-2xl">And now… there’s a little something for you.</p>
        <button type="button" onClick={onContinue} disabled={entering} className="btn-magic uppercase">
          A Little Gift for You <span aria-hidden>♡</span>
        </button>
        <p className="mt-5 text-xs tracking-[0.22em] text-lilac/70">MADE WITH CARE · JUST FOR YOU</p>
      </motion.div>
    </motion.section>
  );
}
