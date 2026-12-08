"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "../Section";

const unsaid = [
  { title: "A little thing I remember", text: "The borrowed notebook, the phone number, and those ordinary moments that became part of a story I still remember." },
  { title: "Something I admire", text: "You try to understand people and see things from their perspective. That kindness matters more than you may realise." },
  { title: "A wish I keep", text: "May you always find people and places where you feel respected, understood, safe and free to be yourself." },
  { title: "A simple truth", text: "I am grateful for the conversations we have shared. I don't want those memories to become expectations or pressure." },
  { title: "One last little note", text: "You don't have to be mine to be someone I'll always wish the very best for." },
];

const wishes = [
  ["For your mornings", "May every morning bring you a new reason to smile."],
  ["For your nights", "May your nights be peaceful and your heart always find rest."],
  ["For your dreams", "May you achieve everything you have ever quietly wished for."],
  ["For your journey", "May life take you to places where you feel appreciated, respected and happy."],
  ["For your heart", "May you always have the freedom, courage and kindness to be yourself."],
  ["For every new chapter", "May each page bring learning, beautiful friendships and moments worth remembering."],
];

export default function BirthdayChapters() {
  const [opened, setOpened] = useState<number[]>([]);
  const [flower, setFlower] = useState<number | null>(null);
  const [star, setStar] = useState<number | null>(null);

  const toggle = (i: number) => setOpened((old) => old.includes(i) ? old.filter((x) => x !== i) : [...old, i]);

  return (
    <>
      <Section id="dedication" kicker="Chapter 02 · A birthday dedication" title="Today Is About Celebrating You">
        <motion.blockquote initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass mx-auto max-w-3xl rounded-[2rem] px-7 py-10 text-center sm:px-14 sm:py-14">
          <img src="/images/animated-tulip.svg" alt="" className="mx-auto h-20 w-16" />
          <p className="serif mt-5 text-2xl italic leading-relaxed text-silver sm:text-4xl">“If I could give you one thing today, it would be the ability to see yourself through the eyes of everyone who genuinely appreciates you.”</p>
          <p className="script mt-6 text-2xl text-pink">A day to celebrate Ankita</p>
        </motion.blockquote>
      </Section>

      <Section id="introduction" kicker="Chapter 04 · Before the story begins" title="A Little Reminder">
        <div className="mx-auto max-w-2xl text-center">
          <p className="serif text-2xl leading-relaxed text-silver sm:text-3xl">“Before you read anything, remember this: today isn't about my feelings. Today is about celebrating you.”</p>
          <p className="mt-6 text-sm tracking-[.22em] text-lilac">YOUR DAY · YOUR DREAMS · YOUR HAPPINESS</p>
        </div>
      </Section>

      <Section id="two-days" kicker="Chapter 06 · A small realisation" title="The Two Days I Noticed Your Absence">
        <div className="glass mx-auto max-w-3xl rounded-3xl p-7 text-center sm:p-11">
          <p className="serif text-xl leading-relaxed text-silver sm:text-2xl">“The college was the same, but something felt different. That's when I began to understand that your presence had quietly become important to me.”</p>
          <div aria-hidden className="my-7 flex items-center justify-center gap-4"><img src="/images/animated-evil-eye.svg" alt="" className="h-12 w-16 opacity-90" /><span className="h-px w-12 bg-gradient-to-r from-transparent via-gold to-transparent" /><img src="/images/animated-tulip.svg" alt="" className="h-14 w-10" /></div>
          <p className="text-silver/80">A little moment from the beginning of the story.</p>
        </div>
      </Section>

      <Section id="remember" kicker="Chapter 09 · Little details" title="Things I Remember About You">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["flower", "Tulips", "I remember that your favourite flower is a tulip."],
            ["music", "Playlists and songs", "The music and little preferences you have shared."],
            ["conversation", "Our conversations", "The screenshots and small moments that remind me of things we talked about."],
            ["spark", "The little details", "The things you may not notice about yourself, but that stay in my memory."],
          ].map(([kind, title, text]) => <div key={title} className="glass rounded-3xl p-6 text-center"><div className="flex h-20 items-center justify-center">{kind === "flower" ? <img src="/images/animated-tulip.svg" alt="" className="h-20 w-16" /> : <span className="serif text-3xl tracking-[.25em] text-gold">{kind === "music" ? "♫  ♪" : kind === "conversation" ? "✉" : "✧  ✦"}</span>}</div><h3 className="serif mt-3 text-2xl text-gold">{title}</h3><p className="mt-2 text-silver">{text}</p></div>)}
        </div>
      </Section>

      <Section id="beyond-beauty" kicker="Chapter 11 · More than what eyes can see" title="The Person You Are">
        <div className="mx-auto max-w-3xl text-center">
          <p className="serif text-2xl leading-relaxed text-silver sm:text-3xl">“You are more than the beauty someone sees. Your kindness and understanding make you special.”</p>
          <p className="mt-6 leading-relaxed text-silver/80">I admire the way you try to understand people, listen and care. Your thoughts, empathy and individuality are part of what makes you you.</p>
        </div>
      </Section>

      <Section id="tulips" kicker="Chapter 12 · Your favourite flower" title="A Little Tulip Chapter">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-pink/20 bg-gradient-to-br from-pink/10 via-transparent to-lilac/10 px-7 py-10 text-center sm:px-14">
          <div className="flex justify-center gap-5" aria-hidden>{[0,1,2].map((n) => <img key={n} src="/images/animated-tulip.svg" alt="" className="h-28 w-20" style={{ animationDelay: `${n * .45}s` }} />)}</div>
          <p className="serif mt-7 text-2xl italic leading-relaxed text-silver sm:text-3xl">“I remember your favourite flower. If every tulip carried a wish, I would fill an entire garden with wishes for you.”</p>
        </div>
      </Section>

      <Section id="garden" kicker="Chapter 13 · A little interactive surprise" title="A Garden of Birthday Wishes">
        <p className="mx-auto mb-8 max-w-xl text-center text-silver">Choose a tulip or a little nazar charm. Each one holds a small wish for your year ahead.</p>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {Array.from({ length: 10 }, (_, i) => {
            const isCharm = [2, 6, 9].includes(i);
            return <button key={i} onClick={() => setFlower(flower === i ? null : i)} aria-label={`Open birthday wish ${i + 1}${isCharm ? ", protective nazar charm" : ", tulip"}`} aria-pressed={flower === i} className={`glass flex min-h-32 items-center justify-center rounded-2xl p-3 transition hover:-translate-y-2 ${flower === i ? "border-gold shadow-[0_0_30px_rgb(255_217_138/.3)]" : ""}`}><img src={isCharm ? "/images/animated-evil-eye.svg" : "/images/animated-tulip.svg"} alt="" className={isCharm ? "h-28 w-24" : "h-28 w-20"} /></button>;
          })}
        </div>
        <AnimatePresence mode="wait">
          {flower !== null && <motion.p key={flower} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="serif mx-auto mt-7 max-w-xl text-center text-2xl text-gold">{["May you find joy in the little things.", "May your dreams find their way to you.", "May you always feel understood.", "May new places bring you wonder.", "May your hard work bloom into success.", "May your days be filled with gentle happiness.", "May you always have the courage to grow.", "May peace find you wherever you go.", "May kindness return to you in beautiful ways.", "May this year be full of reasons to smile."][flower]}</motion.p>}
        </AnimatePresence>
      </Section>

      <Section id="unsaid" kicker="Chapter 14 · Things I never said" title="Little Notes, One by One">
        <div className="grid gap-4 sm:grid-cols-2">
          {unsaid.map((item, i) => <button key={item.title} onClick={() => toggle(i)} aria-expanded={opened.includes(i)} className="glass min-h-40 rounded-3xl p-6 text-left transition hover:-translate-y-1 hover:border-pink">
            <span className="script text-lg text-pink">A note for you · 0{i + 1}</span>
            <span className="serif mt-2 block text-2xl text-gold">{item.title}</span>
            <AnimatePresence>{opened.includes(i) ? <motion.span initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-3 block overflow-hidden text-silver">{item.text}</motion.span> : <span className="mt-3 block text-xs uppercase tracking-widest text-lilac">Tap to reveal</span>}</AnimatePresence>
          </button>)}
        </div>
      </Section>

      <Section id="prayer" kicker="Chapter 15 · A little prayer" title="A Wish I Send Into the Stars">
        <div className="glass mx-auto max-w-3xl rounded-[2rem] px-7 py-10 text-center sm:px-14">
          <p className="serif text-2xl italic leading-relaxed text-silver sm:text-3xl">“May God give you everything your heart quietly wishes for. And may I always have enough kindness to wish you well.”</p>
          <div className="mt-7 flex justify-center gap-5">
            {[0, 1, 2, 3, 4, 5, 6].map((n) => <button key={n} onClick={() => setStar(star === n ? null : n)} aria-label={`Reveal blessing ${n + 1}`} className={`text-2xl transition hover:scale-125 ${star === n ? "text-gold drop-shadow-[0_0_10px_#ffd98a]" : "text-lilac"}`}>✦</button>)}
          </div>
          {star !== null && <p className="script mt-5 text-2xl text-pink">{["Happiness", "Peace", "Good health", "Success", "Kind friendships", "Courage", "Dreams fulfilled"][star]} — always, Ankita.</p>}
        </div>
      </Section>

      <Section id="wishes" kicker="Chapter 17 · A collection of birthday wishes" title="For Every Part of Your Journey">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wishes.map(([title, text]) => <article key={title} className="glass rounded-3xl p-6 text-center"><span className="text-2xl" aria-hidden>✧</span><h3 className="serif mt-2 text-2xl text-gold">{title}</h3><p className="mt-2 text-silver">{text}</p></article>)}
        </div>
      </Section>
    </>
  );
}
