"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { formatTime } from "../lib/format-time";
import { PlayGlyph, PauseGlyph, PrevGlyph, NextGlyph } from "./transport-icons";

export interface NowPlayingSheetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  artist: string;
  album?: string;
  coverSrc?: string;
  playing: boolean;
  position: number;
  duration: number;
  onPlayingChange?: (p: boolean) => void;
  onSeek?: (s: number) => void;
  onPrevious?: () => void;
  onNext?: () => void;
  onClose?: () => void;
}

/** Full-height player for phones: big cover, title, a seek slider, large transport buttons and a close handle. */
const NowPlayingSheet = React.forwardRef<HTMLDivElement, NowPlayingSheetProps>(({ title, artist, album, coverSrc, playing, position, duration, onPlayingChange, onSeek, onPrevious, onNext, onClose, className, ...props }, ref) => (
  <div ref={ref} role="dialog" aria-label="Now playing" className={cn("flex w-full max-w-sm flex-col items-center rounded-md border border-border bg-card p-4", className)} {...props}>
    <button type="button" aria-label="Close player" onClick={onClose} className="mb-3 flex h-8 w-16 items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span aria-hidden className="h-1 w-10 rounded-full bg-muted-foreground/50" /></button>
    <div className="aspect-square w-full overflow-hidden rounded-md border border-border bg-muted">{coverSrc ? <img src={coverSrc} alt="" className="h-full w-full object-cover" /> : <span aria-hidden className="flex h-full w-full items-center justify-center text-7xl font-semibold text-muted-foreground">{title[0]}</span>}</div>
    <div className="mt-4 w-full"><p className="truncate text-lg font-semibold text-foreground">{title}</p><p className="truncate text-sm text-muted-foreground">{artist}{album ? ` · ${album}` : ""}</p></div>
    <input type="range" aria-label="Seek" min={0} max={duration} value={Math.min(position, duration)} aria-valuetext={`${formatTime(position)} of ${formatTime(duration)}`} onChange={(e) => onSeek?.(Number(e.target.value))} className="mt-3 h-6 w-full accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
    <div className="flex w-full justify-between text-xs tabular-nums text-muted-foreground"><span>{formatTime(position)}</span><span>{formatTime(duration)}</span></div>
    <div className="mt-2 flex items-center gap-3">
      <button type="button" aria-label="Previous track" onClick={onPrevious} className="flex h-12 w-12 items-center justify-center rounded-md text-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><PrevGlyph className="h-6 w-6" /></button>
      <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => onPlayingChange?.(!playing)} className="flex h-14 w-14 items-center justify-center rounded-md bg-primary text-primary-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{playing ? <PauseGlyph className="h-7 w-7" /> : <PlayGlyph className="h-7 w-7" />}</button>
      <button type="button" aria-label="Next track" onClick={onNext} className="flex h-12 w-12 items-center justify-center rounded-md text-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><NextGlyph className="h-6 w-6" /></button>
    </div>
  </div>
));
NowPlayingSheet.displayName = "NowPlayingSheet";

export { NowPlayingSheet };
