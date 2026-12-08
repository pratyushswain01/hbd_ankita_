"use client";
import { motion } from "framer-motion";

export default function Section({ id, title, kicker, children }: { id: string; title: string; kicker: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative mx-auto max-w-5xl scroll-mt-16 px-5 py-24 sm:py-32">
      <motion.header initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.8 }} className="mb-14 text-center">
        <p className="script text-2xl text-pink">{kicker}</p>
        <h2 id={`${id}-title`} className="serif gold-text mt-2 pb-1 text-4xl font-semibold leading-tight text-balance sm:text-6xl">{title}</h2>
        <div aria-hidden className="mt-4 text-gold">✦ ✧ ✦</div>
      </motion.header>
      {children}
    </section>
  );
}
