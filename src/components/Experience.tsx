"use client";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/data/birthday-content";
import Sky from "./effects/Sky";
import Entry from "./Entry";
import BirthdayReveal from "./BirthdayReveal";
import MusicPlayer, { type PlayerHandle } from "./MusicPlayer";
import Nav from "./Nav";
import SecretStar from "./SecretStar";
import Cake from "./sections/Cake";
import Finale from "./sections/Finale";
import Hero from "./sections/Hero";
import Letter from "./sections/Letter";
import Memories from "./sections/Memories";
import Poem from "./sections/Poem";
import BirthdayChapters from "./sections/BirthdayChapters";
import Special from "./sections/Special";
import Timeline from "./sections/Timeline";

type Stage = "entry" | "entering" | "reveal" | "revealing" | "inside";

export default function Experience({ content }: { content: Content }) {
  const [stage, setStage] = useState<Stage>("entry");
  const [round, setRound] = useState(0);
  const player = useRef<PlayerHandle>(null);

  useEffect(() => {
    document.documentElement.style.overflow = stage === "inside" ? "" : "hidden";

    if (stage === "entering") {
      const timer = setTimeout(() => setStage("reveal"), 1800);
      return () => clearTimeout(timer);
    }

    if (stage === "revealing") {
      const timer = setTimeout(() => setStage("inside"), 1500);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  const enter = () => {
    setStage("entering");
    if (content.music.startOnEnter) player.current?.play();
  };

  const openGift = () => setStage("revealing");

  const replay = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setRound((r) => r + 1);
    setStage("entry");
  };

  const showingEntry = stage === "entry" || stage === "entering";
  const showingReveal = stage === "reveal" || stage === "revealing";

  return (
    <MotionConfig reducedMotion="user">
      <div className="night min-h-svh">
        <Sky petals={stage !== "entry"} warp={stage === "entering" || stage === "revealing"} />
        <AnimatePresence mode="wait">
          {showingEntry && (
            <Entry
              key={`entry-${round}`}
              content={content}
              entering={stage === "entering"}
              onEnter={enter}
            />
          )}
          {showingReveal && (
            <BirthdayReveal
              key={`birthday-reveal-${round}`}
              entering={stage === "revealing"}
              onContinue={openGift}
            />
          )}
        </AnimatePresence>

        <div
          inert={stage !== "inside"}
          className={`relative z-[2] transition-opacity duration-1000 ${stage === "inside" ? "opacity-100" : "opacity-0"}`}
        >
          <Nav />
          <main key={round} className="relative z-[2]">
            <Hero title={content.greeting.title} subtitle={content.greeting.subtitle} date={content.birthdayDate} show={stage === "inside"} />
            <Memories photos={content.photos} />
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
