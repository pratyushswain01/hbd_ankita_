 "use client";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Sparkles } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/data/birthday-content";
import Section from "../Section";

const src = (file: string) => `/api/photo/${encodeURIComponent(file)}`;

export default function Memories({ photos }: { photos: Content["photos"] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const step = (d: number) => setOpen((i) => i === null ? i : (i + d + photos.length) % photos.length);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open !== null && !el.open) el.showModal();
    if (open === null && el.open) el.close();
  }, [open]);

  const photo = open === null ? null : photos[open];

  return (
    <Section id="memories" kicker="A little collection of moments" title="Ankita, Through My Favourite Frames">
      <div className="relative mx-auto max-w-6xl">
        <div aria-hidden className="pointer-events-none absolute -inset-5 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(255,190,220,.16),transparent_68%)] blur-2xl" />
        <div className="gallery-frame relative overflow-hidden rounded-[2rem] p-[1px]">
          <div className="relative rounded-[calc(2rem-1px)] border border-white/15 bg-[#170d31]/80 p-4 sm:p-7">
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
              <span className="gallery-orb left-[8%] top-[12%]" />
              <span className="gallery-orb right-[12%] top-[32%] delay-700" />
              <span className="gallery-orb bottom-[12%] left-[48%] delay-1000" />
              <span className="gallery-petal left-[4%] top-[45%]">✿</span>
              <span className="gallery-petal right-[5%] bottom-[18%] delay-700">✿</span>
            </div>
            <div className="relative mb-6 flex flex-col items-center text-center">
              <span className="script text-2xl text-pink">Six little windows, countless lovely details</span>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-lilac/80">A few moments, kept safe in a little frame of their own.</p>
              <div className="mt-3 flex items-center gap-2 text-xs tracking-[.25em] text-gold/80"><Sparkles size={13}/> A GALLERY FOR ANKITA <Sparkles size={13}/></div>
            </div>

            <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
              {photos.map((p, i) => (
                <motion.button key={p.file} type="button" onClick={() => setOpen(i)}
                  initial={{ opacity: 0, y: 24, scale: .97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: .15 }} transition={{ duration: .65, delay: (i % 3) * .1 }}
                  aria-label={`Open photo ${i + 1}: ${p.caption}`}
                  className={`gallery-photo group relative overflow-hidden rounded-2xl p-2 text-left ${i % 3 === 1 ? "sm:translate-y-5" : ""}`}>
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-[#2b1b4a]">
                    <Image src={src(p.file)} alt={p.caption} fill unoptimized sizes="(max-width: 640px) 45vw, 300px" className="object-cover transition duration-700 group-hover:scale-[1.06]" />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#130a2a]/75 via-transparent to-white/5 opacity-80" />
                    <span className="absolute bottom-3 left-3 right-3 script text-lg text-white drop-shadow sm:text-xl">{p.caption}</span>
                  </span>
                  <span className="absolute right-4 top-4 rounded-full border border-white/30 bg-[#160c2c]/50 px-2 py-1 text-[10px] tracking-widest text-white/90 backdrop-blur">0{i + 1}</span>
                </motion.button>
              ))}
            </div>
            <p className="relative mt-8 text-center script text-xl text-lilac/90">Some moments deserve their own little universe.</p>
          </div>
        </div>
      </div>

      <dialog ref={dialog} className="lightbox" aria-label="Ankita photo gallery" onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); }}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) step(d > 0 ? -1 : 1); }}>
        {photo && <div className="gallery-lightbox text-center">
          <div className="relative mx-auto h-[65svh] w-[min(88vw,520px)] overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div key={open} className="absolute inset-0" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .35 }}>
                <Image src={src(photo.file)} alt={photo.caption} fill unoptimized className="object-contain" />
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="script mt-4 text-2xl text-pink" aria-live="polite">{photo.caption}</p>
          <div className="mt-4 flex justify-center gap-4">
            {([["Previous photo", ChevronLeft, () => step(-1)], ["Close", X, () => setOpen(null)], ["Next photo", ChevronRight, () => step(1)]] as const).map(([label, Icon, act]) =>
              <button key={label} onClick={act} aria-label={label} className="glass grid h-12 w-12 place-items-center rounded-full"><Icon size={22}/></button>)}
          </div>
        </div>}
      </dialog>
    </Section>
  );
}
