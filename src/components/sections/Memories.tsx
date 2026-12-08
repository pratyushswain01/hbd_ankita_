"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/data/birthday-content";
import Section from "../Section";

const src = (file: string) => `/api/photo/${encodeURIComponent(file)}`;

export default function Memories({ photos }: { photos: Content["photos"] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length));

  useEffect(() => {
    const el = dialog.current!;
    if (open !== null && !el.open) el.showModal();
    if (open === null && el.open) el.close();
  }, [open]);

  const photo = open === null ? null : photos[open];

  return (
    <Section id="memories" kicker="Our memory garden" title="Our Little Universe of Memories">
      <ul className="grid grid-cols-1 gap-8 min-[480px]:grid-cols-2 lg:grid-cols-3">
        {photos.map((p, i) => (
          <motion.li key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: (i % 3) * 0.12 }}>
            <button onClick={() => setOpen(i)} aria-label={`Open memory: ${p.caption}`}
              className={`block w-full cursor-pointer rounded-md bg-[#fffaf3] p-3 pb-4 text-plum shadow-[0_18px_45px_rgb(0_0_0/.45)] transition duration-500 hover:rotate-0 hover:scale-[1.03] ${i % 2 ? "rotate-2" : "-rotate-2"}`}>
              <span className="relative block aspect-[4/5] overflow-hidden rounded-sm bg-lilac">
                <Image src={src(p.file)} alt={p.caption} fill unoptimized sizes="(max-width: 480px) 90vw, 320px" className="object-cover" />
              </span>
              <span className="script mt-3 block text-xl leading-snug">{p.caption}</span>
              {p.date && <span className="mt-1 block text-xs text-plum/70">{p.date}</span>}
            </button>
          </motion.li>
        ))}
      </ul>

      <dialog ref={dialog} className="lightbox" aria-label="Memory viewer" onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); }}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) step(d > 0 ? -1 : 1); }}>
        {photo && (
          <div className="text-center">
            <div className="relative h-[66svh] w-full">
              <AnimatePresence mode="wait">
                <motion.div key={open} className="absolute inset-0" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <Image src={src(photo.file)} alt={photo.caption} fill unoptimized className="object-contain" />
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="script mt-3 text-2xl" aria-live="polite">{photo.caption}</p>
            {photo.date && <p className="text-sm text-lilac">{photo.date}</p>}
            <div className="mt-3 flex justify-center gap-4">
              {([["Previous memory", ChevronLeft, () => step(-1)], ["Close", X, () => setOpen(null)], ["Next memory", ChevronRight, () => step(1)]] as const).map(([label, Icon, act]) => (
                <button key={label} onClick={act} aria-label={label} className="glass grid h-12 w-12 cursor-pointer place-items-center rounded-full"><Icon size={22} /></button>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </Section>
  );
}
