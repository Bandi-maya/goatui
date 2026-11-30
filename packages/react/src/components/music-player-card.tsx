"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface MusicTrack {
  title: string;
  artist: string;
  /** Length in seconds. */
  length: number;
}

function fmt(s: number) {
  return Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
}

export interface MusicPlayerCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  tracks: readonly MusicTrack[];
  trackIndex?: number;
  defaultTrackIndex?: number;
  onTrackIndexChange?: (index: number) => void;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
}

/** A compact player with a spinning disc, seekable progress and track stepping. */
const MusicPlayerCard = React.forwardRef<HTMLDivElement, MusicPlayerCardProps>(
  ({ tracks, trackIndex, defaultTrackIndex = 0, onTrackIndexChange, playing, defaultPlaying = false, onPlayingChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [ti, setTi] = React.useState(defaultTrackIndex);
    const idx = trackIndex ?? ti;
    const track = tracks[idx];
    const [innerPlaying, setInnerPlaying] = React.useState(defaultPlaying);
    const isPlaying = playing ?? innerPlaying;
    const [pos, setPos] = React.useState(0);
    const barRef = React.useRef<HTMLDivElement>(null);
    React.useEffect(() => {
      if (!isPlaying || !track) return;
      const t = setInterval(() => setPos((p) => (p + 0.5 >= track.length ? 0 : p + 0.5)), 500);
      return () => clearInterval(t);
    }, [isPlaying, track]);
    if (!track) return null;
    const goTrack = (n: number) => {
      const next = ((n % tracks.length) + tracks.length) % tracks.length;
      if (trackIndex === undefined) setTi(next);
      onTrackIndexChange?.(next);
      setPos(0);
    };
    const togglePlay = () => {
      if (playing === undefined) setInnerPlaying(!isPlaying);
      onPlayingChange?.(!isPlaying);
    };
    const seek = (e: React.PointerEvent) => {
      const r = barRef.current?.getBoundingClientRect();
      if (!r) return;
      setPos(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * track.length);
    };
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <div className="flex items-center gap-3">
          <motion.span
            aria-hidden="true"
            className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary shadow-inner"
            animate={reduce || !isPlaying ? {} : { rotate: 360 }}
            transition={{ repeat: Infinity, ease: "linear", duration: 3 }}
          >
            <i className="h-5 w-5 rounded-full border-2 border-primary-foreground/60 bg-card" />
          </motion.span>
          <div className="min-w-0">
            <strong key={track.title} className="block truncate text-sm font-bold text-foreground">{track.title}</strong>
            <span className="block truncate text-xs text-muted-foreground">{track.artist}</span>
          </div>
        </div>
        <div
          ref={barRef}
          role="slider"
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={track.length}
          aria-valuenow={Math.round(pos)}
          tabIndex={0}
          onPointerDown={seek}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") setPos((p) => Math.min(track.length, p + 5));
            if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
          }}
          className="group mt-3 flex h-11 cursor-pointer items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="relative h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <span className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: (pos / track.length) * 100 + "%" }} />
          </span>
        </div>
        <div className="flex justify-between text-[10px] tabular-nums text-muted-foreground">
          <span>{fmt(pos)}</span>
          <span>{fmt(track.length)}</span>
        </div>
        <div className="mt-1 flex items-center justify-center gap-2">
          <button
            type="button"
            aria-label="Previous track"
            onClick={() => goTrack(idx - 1)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /><path d="M6 6v12" /></svg>
          </button>
          <button
            type="button"
            aria-label={isPlaying ? "Pause" : "Play"}
            onClick={togglePlay}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isPlaying ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" /></svg>
            )}
          </button>
          <button
            type="button"
            aria-label="Next track"
            onClick={() => goTrack(idx + 1)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /><path d="M18 6v12" /></svg>
          </button>
        </div>
      </div>
    );
  }
);
MusicPlayerCard.displayName = "MusicPlayerCard";

export { MusicPlayerCard };
