"use client";

import * as React from "react";
import { GlassPanel } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassVideoCardProps {
  /** Video source. When set, a real video element plays under the lens. */
  src?: string;
  title: string;
  meta?: string;
  /** Duration label, for example "2:41". */
  duration?: string;
  onPlayingChange?: (playing: boolean) => void;
  className?: string;
}

/** Video card with a glass play control. Drives a real video element when src is set. */
function GlassVideoCard({ src, title, meta, duration, onPlayingChange, className }: GlassVideoCardProps) {
  const [playing, setPlaying] = React.useState(false);
  const vid = React.useRef<HTMLVideoElement>(null);
  const toggle = () => {
    const next = !playing;
    setPlaying(next);
    const v = vid.current;
    if (v) {
      if (next) void v.play?.()?.catch?.(() => setPlaying(false));
      else v.pause?.();
    }
    onPlayingChange?.(next);
  };
  return (
    <figure className={cn("max-w-md", className)}>
      <div className="relative overflow-hidden rounded-3xl bg-muted">
        {src && <video ref={vid} src={src} className="aspect-video w-full object-cover" onEnded={() => setPlaying(false)} aria-label={title} />}
        <div className={cn(src ? "absolute inset-0" : "")}>
          <GlassPanel height={170} radius={28} inset={30}>
            <button type="button" aria-label={playing ? "Pause" : "Play"} aria-pressed={playing} onClick={toggle} className="flex size-12 items-center justify-center rounded-full transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true">{playing ? <path d="M4.5 3h2.5v10H4.5zM9 3h2.5v10H9z" /> : <path d="M5 3 13 8 5 13z" />}</svg>
            </button>
          </GlassPanel>
        </div>
        {duration && <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-2 py-0.5 text-xs text-white tabular-nums">{duration}</span>}
      </div>
      <figcaption className="mt-2 px-1">
        <strong className="block text-sm text-foreground">{title}</strong>
        {meta && <span className="text-xs text-muted-foreground">{meta}</span>}
      </figcaption>
    </figure>
  );
}

export { GlassVideoCard };
