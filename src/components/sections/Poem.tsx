"use client";

import { motion } from "framer-motion";
import type { Content } from "@/data/birthday-content";
import Section from "../Section";

export default function Poem({ poem }: { poem: Content["poem"] }) {
  return (
    <Section id="memories" kicker="A little verse, written for you" title={poem.title}>
      <motion.article
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9 }}
        className="glass relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-white/15 px-6 py-9 text-center shadow-[0_0_65px_rgb(216_180_254/.12)] sm:px-12 sm:py-14"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-pink/10 via-transparent to-lilac/10" />
        <div aria-hidden className="relative mb-6 flex justify-center gap-5"><img src="/images/animated-tulip.svg" alt="" className="h-20 w-14" /><img src="/images/animated-evil-eye.svg" alt="" className="h-14 w-20 self-center" /><img src="/images/animated-tulip.svg" alt="" className="h-20 w-14" /></div>
        <p className="script relative whitespace-pre-line text-xl leading-[1.9] text-silver sm:text-2xl">
          {poem.text}
        </p>
        <p aria-hidden className="relative mt-8 text-2xl text-gold">✦</p>
      </motion.article>
    </Section>
  );
}
