"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import type { Content } from "@/data/birthday-content";
import Section from "../Section";

export default function Timeline({ items }: { items: Content["timeline"] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const grow = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  return (
    <Section id="story" kicker="Our story" title="Every Beautiful Story Has Its Own Magic">
      <ol ref={ref} className="relative space-y-8">
        <div aria-hidden className="absolute bottom-0 left-4 top-0 w-px bg-white/20 md:left-1/2" />
        <motion.div aria-hidden style={{ scaleY: grow }} className="absolute bottom-0 left-[15px] top-0 w-[3px] origin-top rounded bg-gradient-to-b from-gold via-pink to-lilac shadow-[0_0_16px_#ffb3d1] md:left-[calc(50%-1px)]" />
        {items.map((item, i) => (
          <motion.li key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }}
            className={`relative pl-11 md:w-1/2 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pl-0 md:pr-12"}`}>
            <span aria-hidden className={`absolute left-2 top-7 h-4 w-4 rounded-full bg-gold shadow-[0_0_18px_6px_rgb(255_217_138/.6)] ${i % 2 ? "md:-left-2" : "md:-right-2 md:left-auto"}`} />
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="glass w-full cursor-pointer rounded-3xl p-6 text-left transition hover:border-pink">
              <span className="script text-xl text-pink">{item.date}</span>
              <span className="serif mt-1 flex items-center justify-between gap-3 text-2xl font-semibold">{item.title}<span aria-hidden className="text-gold">{open === i ? "−" : "+"}</span></span>
              {open === i && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 block text-silver">{item.text}</motion.span>}
            </button>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
