"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassAudioRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  /** Shown at the end, such as "2:41". */
  duration?: string;
  /** Audio URL. When set a real audio element plays and pauses. */
  src?: string;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
}

const BARS = [10, 16, 8, 14, 18, 12, 9, 15, 11, 17, 7, 13];

/** Audio row on a glass strip with a play button. Works with a src or as a controlled UI. */
export function GlassAudioRow({ title, duration, src, playing, defaultPlaying = false, onPlayingChange, className, ...props }: GlassAudioRowProps) {
  const [on, setOn] = useControllable(playing, defaultPlaying, onPlayingChange);
  const audio = React.useRef<HTMLAudioElement>(null);
  React.useEffect(() => {
    const a = audio.current;
    if (!a) return;
    if (on) { void a.play?.()?.catch?.(() => setOn(false)); } else a.pause?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on]);
  return (
    <GlassSurface radius={30} material="strip" className={cn("w-full", className)} {...props}>
      <div className="flex items-center gap-3 p-2.5">
        <button type="button" aria-label={(on ? "Pause " : "Play ") + title} aria-pressed={on} onClick={() => setOn(!on)} className={cn("grid size-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/15", glassFocus)}>
          {on ? (
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-4"><rect x="3" y="2.5" width="3.4" height="11" rx="1" /><rect x="9.6" y="2.5" width="3.4" height="11" rx="1" /></svg>
          ) : (
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-4"><path d="M4.5 2.8v10.4c0 .8.9 1.3 1.6.9l8-5.2c.6-.4.6-1.4 0-1.8l-8-5.2c-.7-.4-1.6.1-1.6.9Z" /></svg>
          )}
        </button>
        <div className="min-w-0 flex-1">
          <strong className="block truncate text-sm">{title}</strong>
          <div aria-hidden="true" className="mt-1 flex h-5 items-end gap-0.5" data-playing={on}>
            {BARS.map((h, i) => (
              <span key={i} className={cn("w-1 rounded-full bg-white/70", on && "animate-pulse motion-reduce:animate-none")} style={{ height: h, animationDelay: i * 90 + "ms" }} />
            ))}
          </div>
        </div>
        {duration && <span className="pr-2 text-xs tabular-nums text-white/70">{duration}</span>}
      </div>
      {src && <audio ref={audio} src={src} preload="none" onEnded={() => setOn(false)} />}
    </GlassSurface>
  );
}
