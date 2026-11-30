"use client";

import * as React from "react";
import { motion, useAnimationFrame, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const pad2 = (n: number) => String(n).padStart(2, "0");
const fmt = (s: number) => `${Math.floor(s / 60)}:${pad2(Math.floor(s % 60))}`;

function WaveBar({ i, h, n, pos, boost }: { i: number; h: number; n: number; pos: MotionValue<number>; boost: boolean }) {
  const s = useTransform(pos, (p) => (boost ? 1 + Math.max(0, 1 - Math.abs(i / n - p) * 10) * 0.32 : 1));
  return <motion.i className="w-1 flex-none origin-bottom rounded-full bg-current" style={{ height: h, scaleY: s }} />;
}

function Bars({ bars, pos, boost }: { bars: readonly number[]; pos: MotionValue<number>; boost: boolean }) {
  return (
    <>
      {bars.map((h, i) => (
        <WaveBar key={i} i={i} h={h} n={bars.length} pos={pos} boost={boost} />
      ))}
    </>
  );
}

export interface WaveScrubberProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Total duration in seconds. Default 222. */
  duration?: number;
  /** Bar heights in px (0-56). A pseudo-waveform is generated when omitted. */
  bars?: readonly number[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (seconds: number) => void;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  "aria-label": string;
}

/** Bars swell around the playhead; hovering previews the time you would land on. */
const WaveScrubber = React.forwardRef<HTMLDivElement, WaveScrubberProps>(
  ({ duration = 222, bars, value, defaultValue = 0, onValueChange, playing, defaultPlaying = false, onPlayingChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const wave = React.useMemo(
      () =>
        bars ??
        Array.from({ length: 60 }, (_, i) => {
          const h = 0.22 + 0.5 * Math.abs(Math.sin(i * 0.43) * Math.cos(i * 0.17 + 1)) + 0.2 * (((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 0.28);
          return Math.round(clamp(h, 0.16, 1) * 56);
        }),
      [bars]
    );
    const pos = useMotionValue(clamp((value ?? defaultValue) / duration, 0, 1));
    const [sec, setSec] = React.useState(Math.floor(pos.get() * duration));
    const [innerPlaying, setInnerPlaying] = React.useState(defaultPlaying);
    const isPlaying = playing ?? innerPlaying;
    const [hover, setHover] = React.useState<number | null>(null);
    const clip = useTransform(pos, (p) => `inset(0 ${(1 - p) * 100}% 0 0)`);
    const head = useTransform(pos, (p) => `${p * 100}%`);
    useMotionValueEvent(pos, "change", (p) => {
      const s = Math.floor(p * duration);
      setSec(s);
      onValueChange?.(s);
    });
    React.useEffect(() => {
      if (value !== undefined) pos.set(clamp(value / duration, 0, 1));
    }, [value, duration, pos]);
    useAnimationFrame((_, dt) => {
      if (!isPlaying) return;
      const n = pos.get() + dt / 1000 / duration;
      if (n >= 1) {
        pos.set(1);
        setIsPlaying(false);
      } else pos.set(n);
    });
    const setIsPlaying = (v: boolean) => {
      if (playing === undefined) setInnerPlaying(v);
      onPlayingChange?.(v);
    };
    const track = React.useRef<HTMLDivElement>(null);
    const scrubbing = React.useRef(false);
    const fromClientX = (clientX: number) => {
      const r = track.current?.getBoundingClientRect();
      if (!r) return;
      pos.set(clamp((clientX - r.left) / r.width, 0, 1));
    };
    const seek = (d: number) => pos.set(clamp(pos.get() + d / duration, 0, 1));
    return (
      <div ref={ref} className={cn("w-full max-w-lg rounded-xl border border-border bg-card p-4", className)} {...props}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{ariaLabel}</span>
          <output className="text-xs tabular-nums text-muted-foreground">{fmt(duration)}</output>
        </div>
        <div
          ref={track}
          role="slider"
          tabIndex={0}
          aria-label="Playback position"
          aria-valuemin={0}
          aria-valuemax={duration}
          aria-valuenow={sec}
          aria-valuetext={`${fmt(sec)} of ${fmt(duration)}`}
          className="relative flex h-16 cursor-pointer touch-none items-center gap-px rounded-md px-1 text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onPointerDown={(e) => {
            scrubbing.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            fromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (scrubbing.current) fromClientX(e.clientX);
            const r = e.currentTarget.getBoundingClientRect();
            setHover(clamp((e.clientX - r.left) / r.width, 0, 1));
          }}
          onPointerUp={() => (scrubbing.current = false)}
          onPointerCancel={() => (scrubbing.current = false)}
          onPointerLeave={() => setHover(null)}
          onKeyDown={(e) => {
            if (e.key === " ") {
              e.preventDefault();
              setIsPlaying(!isPlaying);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              seek(5);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              seek(-5);
            } else if (e.key === "Home") {
              e.preventDefault();
              pos.set(0);
            } else if (e.key === "End") {
              e.preventDefault();
              pos.set(1);
            }
          }}
        >
          <div className="absolute inset-x-1 flex h-full items-center gap-px">
            <Bars bars={wave} pos={pos} boost={!reduce} />
          </div>
          <motion.div className="absolute inset-x-1 flex h-full items-center gap-px text-primary" style={{ clipPath: clip }}>
            <Bars bars={wave} pos={pos} boost={!reduce} />
          </motion.div>
          <motion.span className="absolute top-1/2 h-8 w-0.5 -translate-y-1/2 rounded bg-foreground" style={{ left: head }} aria-hidden="true" />
          {hover !== null && (
            <span className="absolute -top-6 -translate-x-1/2 rounded bg-popover px-1.5 py-0.5 text-[10px] tabular-nums text-popover-foreground shadow" style={{ left: `${hover * 100}%` }} aria-hidden="true">
              {fmt(hover * duration)}
            </span>
          )}
        </div>
        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            aria-label={isPlaying ? "Pause" : "Play"}
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isPlaying ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            )}
          </button>
          <output className="text-sm font-semibold tabular-nums text-foreground">
            {fmt(sec)} <small className="font-normal text-muted-foreground">/ {fmt(duration)}</small>
          </output>
          <button
            type="button"
            aria-label="Back 5 seconds"
            onClick={() => seek(-5)}
            className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-md text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>
        </div>
      </div>
    );
  }
);
WaveScrubber.displayName = "WaveScrubber";

export { WaveScrubber };
