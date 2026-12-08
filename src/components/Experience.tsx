"use client";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/data/birthday-content";
import Sky from "./effects/Sky";
import Entry from "./Entry";
import MusicPlayer, { type PlayerHandle } from "./MusicPlayer";
import Nav from "./Nav";
import SecretStar from "./SecretStar";
import Cake from "./sections/Cake";
import Finale from "./sections/Finale";
import Hero from "./sections/Hero";
import Letter from "./sections/Letter";
import Poem from "./sections/Poem";
import BirthdayChapters from "./sections/BirthdayChapters";
import Special from "./sections/Special";
import Timeline from "./sections/Timeline";

export default function Experience({ content }: { content: Content }) {
  const [stage, setStage] = useState<"entry" | "entering" | "inside">("entry");
  const [round, setRound] = useState(0);
  const player = useRef<PlayerHandle>(null);

  useEffect(() => {
    document.documentElement.style.overflow = stage === "inside" ? "" : "hidden";
    if (stage !== "entering") return;
    const t = setTimeout(() => setStage("inside"), 2600);
    return () => clearTimeout(t);
  }, [stage]);

  const enter = () => {
    setStage("entering");
    if (content.music.startOnEnter) player.current?.play(); // inside the click, so browsers allow it
  };
  const replay = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setRound((r) => r + 1); // resets letter, cards, cake; music keeps playing
    setStage("entry");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="night min-h-svh">
        <Sky petals={stage !== "entry"} warp={stage === "entering"} />
        <AnimatePresence>
          {stage !== "inside" && <Entry key={round} content={content} entering={stage === "entering"} onEnter={enter} />}
        </AnimatePresence>
        <div inert={stage !== "inside"} className={`relative z-[2] transition-opacity duration-1000 ${stage === "inside" ? "opacity-100" : "opacity-0"}`}>
          <Nav />
          <main key={round} className="relative z-[2]">
            <Hero title={content.greeting.title} subtitle={content.greeting.subtitle} date={content.birthdayDate} show={stage === "inside"} />
            <BirthdayChapters />
            <Poem poem={content.poem} />
            <Letter text={content.letter} />
            <Special reasons={content.reasons} />
            <Cake wish={content.wish} />
            <Timeline items={content.timeline} />
            <SecretStar message={content.secret} />
            <Finale final={content.final} onReplay={replay} />
          </main>
        </div>
        <MusicPlayer ref={player} music={content.music} visible={stage === "inside"} />
      </div>
    </MotionConfig>
  );
}
