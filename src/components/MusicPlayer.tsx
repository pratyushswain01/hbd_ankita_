"use client";
import { ChevronDown, Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import type { Content } from "@/data/birthday-content";

export type PlayerHandle = { play: () => void };

const time = (s: number) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");

const MusicPlayer = forwardRef<PlayerHandle, { music: Content["music"]; visible: boolean }>(function MusicPlayer({ music, visible }, ref) {
  const audio = useRef<HTMLAudioElement>(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [now, setNow] = useState(0);
  const [length, setLength] = useState(0);
  const [error, setError] = useState(false);

  const play = () => {
    const a = audio.current!;
    a.volume = volume;
    setError(false);
    a.play().catch(() => setError(true));
  };
  useImperativeHandle(ref, () => ({ play }));
  const toggle = () => (audio.current!.paused ? play() : audio.current!.pause());
  const icon = "grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full";

  return (
    <div className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 ${visible ? "" : "hidden"}`}>
      <audio ref={audio} src={music.src} loop preload="metadata" muted={muted}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setError(true)}
        onTimeUpdate={(e) => { setNow(e.currentTarget.currentTime); setLength(e.currentTarget.duration || 0); }}
        onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
        onDurationChange={(e) => setLength(e.currentTarget.duration)} />
      {!open ? (
        <button onClick={() => setOpen(true)} aria-label="Open music player" className={`glass ${icon} !h-14 !w-14 bg-plum/80 text-gold ${playing ? "shadow-[0_0_28px_#ffd98a]" : ""}`}><Music size={22} /></button>
      ) : (
        <div role="group" aria-label="Music player" className="glass w-[min(20rem,calc(100vw-2rem))] rounded-3xl !bg-plum/95 p-4">
          <div className="flex items-center gap-3">
            <div aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-pink via-lilac to-sky bg-cover bg-center text-2xl text-plum" style={music.artwork ? { backgroundImage: `url("${music.artwork}")` } : undefined}>{music.artwork ? "" : "♫"}</div>
            <div className="min-w-0 flex-1">
              <p className="serif truncate text-xl font-semibold">{music.title}</p>
              <p className="truncate text-xs text-lilac">{error ? "Could not play the audio file" : music.subtitle}</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Minimise music player" className={icon}><ChevronDown size={20} /></button>
          </div>
          <input type="range" aria-label="Song progress" className="mt-3 w-full accent-[#ffb3d1]" min={0} max={length || 1} step={0.1} value={now}
            onChange={(e) => { audio.current!.currentTime = +e.target.value; setNow(+e.target.value); }} />
          <div className="flex justify-between text-[11px] text-lilac"><span>{time(now)}</span><span>{time(length)}</span></div>
          <div className="mt-1 flex items-center gap-2">
            <button onClick={toggle} aria-label={playing ? "Pause" : "Play"} className={`${icon} bg-gold text-plum`}>{playing ? <Pause size={20} /> : <Play size={20} />}</button>
            <button onClick={() => setMuted(!muted)} aria-label={muted ? "Unmute" : "Mute"} aria-pressed={muted} className={icon}>{muted ? <VolumeX size={20} /> : <Volume2 size={20} />}</button>
            <input type="range" aria-label="Volume" className="min-w-0 flex-1 accent-[#ffd98a]" min={0} max={1} step={0.05} value={volume}
              onChange={(e) => { const v = +e.target.value; setVolume(v); audio.current!.volume = v; setMuted(false); }} />
          </div>
        </div>
      )}
    </div>
  );
});

export default MusicPlayer;
