"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VideoClip {
  title: string;
  /** Length in seconds. */
  length: number;
  /** Short tab label; defaults to the text before the first comma. */
  tab?: string;
}

function fmtT(s: number) {
  return Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
}

export interface VideoPlayerCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  clips: readonly VideoClip[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  muted?: boolean;
  defaultMuted?: boolean;
  onMutedChange?: (muted: boolean) => void;
  /** Poster art slot. */
  poster?: React.ReactNode;
}

/** A video card with big-play poster, seekable progress, mute and clip tabs. */
const VideoPlayerCard = React.forwardRef<HTMLDivElement, VideoPlayerCardProps>(
  (
    {
      clips,
      index,
      defaultIndex = 0,
      onIndexChange,
      playing,
      defaultPlaying = false,
      onPlayingChange,
      muted,
      defaultMuted = false,
      onMutedChange,
      poster,
      className,
      ...props
    },
    ref
  ) => {
    const [ci, setCi] = React.useState(defaultIndex);
    const idx = index ?? ci;
    const cur = clips[idx];
    const [ip, setIp] = React.useState(defaultPlaying);
    const isPlaying = playing ?? ip;
    const [im, setIm] = React.useState(defaultMuted);
    const isMuted = muted ?? im;
    const [pos, setPos] = React.useState(0);
    const barRef = React.useRef<HTMLDivElement>(null);
    React.useEffect(() => {
      if (!isPlaying || !cur) return;
      const t = setInterval(() => setPos((p) => (p + 1 >= cur.length ? 0 : p + 1)), 1000);
      return () => clearInterval(t);
    }, [isPlaying, cur]);
    if (!cur) return null;
    const togglePlay = () => {
      if (playing === undefined) setIp(!isPlaying);
      onPlayingChange?.(!isPlaying);
    };
    const seek = (e: React.PointerEvent) => {
      const r = barRef.current?.getBoundingClientRect();
      if (!r) return;
      setPos(Math.round(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * cur.length));
    };
    return (
      <div ref={ref} className={cn("w-full max-w-sm overflow-hidden rounded-xl border border-border bg-card shadow-sm", className)} {...props}>
        <div className="relative flex h-40 items-center justify-center bg-muted" role="img" aria-label="Video preview">
          {poster ?? <span aria-hidden="true" className="absolute inset-x-6 top-1/2 h-px bg-foreground/10" />}
          <button
            type="button"
            aria-label={isPlaying ? "Pause" : "Play"}
            onClick={togglePlay}
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isPlaying ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" /></svg>
            )}
          </button>
        </div>
        <div className="p-4">
          <div className="flex items-baseline justify-between gap-2">
            <strong className="truncate text-xs font-semibold text-foreground">{cur.title}</strong>
            <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{fmtT(pos)} / {fmtT(cur.length)}</span>
          </div>
          <div
            ref={barRef}
            role="slider"
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={cur.length}
            aria-valuenow={pos}
            tabIndex={0}
            onPointerDown={seek}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") setPos((p) => Math.min(cur.length, p + 5));
              if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
            }}
            className="mt-2 flex h-11 cursor-pointer items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="relative h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <span className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: (pos / cur.length) * 100 + "%" }} />
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={isMuted ? "Unmute" : "Mute"}
              aria-pressed={isMuted}
              onClick={() => {
                if (muted === undefined) setIm(!isMuted);
                onMutedChange?.(!isMuted);
              }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {isMuted ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="m22 9-6 6M16 9l6 6" /></svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></svg>
              )}
            </button>
            <div role="tablist" className="flex min-w-0 flex-1 gap-1">
              {clips.map((c, i) => (
                <button
                  key={c.title}
                  type="button"
                  role="tab"
                  aria-selected={idx === i}
                  onClick={() => {
                    if (index === undefined) setCi(i);
                    onIndexChange?.(i);
                    setPos(0);
                  }}
                  className={cn(
                    "flex h-11 min-w-0 flex-1 items-center justify-center truncate rounded-md px-2 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    idx === i ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {c.tab ?? c.title.split(",")[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
);
VideoPlayerCard.displayName = "VideoPlayerCard";

export { VideoPlayerCard };
