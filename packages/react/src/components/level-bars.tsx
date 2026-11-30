"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface LevelBarsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Lit bars, 0..bars. */
  level?: number;
  defaultLevel?: number;
  onLevelChange?: (level: number) => void;
  bars?: number;
  muted?: boolean;
  defaultMuted?: boolean;
  onMutedChange?: (muted: boolean) => void;
  "aria-label": string;
}

/** Segmented level meter: tap or drag across the bars, press M or the icon to mute. */
const LevelBars = React.forwardRef<HTMLDivElement, LevelBarsProps>(
  ({ level, defaultLevel, onLevelChange, bars = 20, muted, defaultMuted, onMutedChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const [innerLevel, setInnerLevel] = React.useState(defaultLevel ?? Math.round(bars * 0.65));
    const [innerMuted, setInnerMuted] = React.useState(defaultMuted ?? false);
    const lvl = Math.max(0, Math.min(bars, level ?? innerLevel));
    const isMuted = muted ?? innerMuted;
    const eff = isMuted ? 0 : lvl;
    const track = React.useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const setLevel = (n: number) => {
      const next = Math.max(0, Math.min(bars, Math.round(n)));
      if (level === undefined) setInnerLevel(next);
      if (next !== lvl) onLevelChange?.(next);
    };
    const setMuted = (m: boolean) => {
      if (muted === undefined) setInnerMuted(m);
      if (m !== isMuted) onMutedChange?.(m);
    };
    const fromX = (x: number) => {
      const r = track.current?.getBoundingClientRect();
      if (!r || r.width === 0) return;
      setMuted(false);
      setLevel(Math.min(bars, Math.max(0, ((x - r.left) / r.width) * bars)));
    };
    return (
      <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
        <div className="mb-2 flex items-center justify-between">
          <button
            type="button"
            aria-pressed={isMuted}
            aria-label={isMuted ? "Unmute" : "Mute"}
            onClick={() => setMuted(!isMuted)}
            className="relative inline-flex size-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isMuted ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <line x1="22" y1="9" x2="16" y2="15" />
                <line x1="16" y1="9" x2="22" y2="15" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </button>
          <output className="text-sm tabular-nums text-muted-foreground">{Math.round((eff / bars) * 100)}%</output>
        </div>
        <div
          ref={track}
          role="slider"
          tabIndex={0}
          aria-label={ariaLabel}
          aria-valuemin={0}
          aria-valuemax={bars}
          aria-valuenow={eff}
          aria-valuetext={`${Math.round((eff / bars) * 100)} percent`}
          className="flex h-16 touch-none items-end gap-[3px] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          onPointerDown={(e) => {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            fromX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.buttons) fromX(e.clientX);
          }}
          onKeyDown={(e) => {
            if (e.key === "m" || e.key === "M") {
              e.preventDefault();
              setMuted(!isMuted);
              return;
            }
            const map: Record<string, number> = { ArrowRight: lvl + 1, ArrowUp: lvl + 1, ArrowLeft: lvl - 1, ArrowDown: lvl - 1, Home: 0, End: bars };
            if (!(e.key in map)) return;
            e.preventDefault();
            setMuted(false);
            setLevel(map[e.key]);
          }}
        >
          {Array.from({ length: bars }, (_, i) => {
            const on = i < eff;
            return (
              <motion.span
                key={i}
                className={cn("flex-1 rounded-sm", on ? "bg-primary" : "bg-border")}
                style={{ height: `${25 + Math.round(Math.pow(i / Math.max(1, bars - 1), 1.4) * 75)}%`, transformOrigin: "bottom" }}
                initial={false}
                animate={{ scaleY: on ? 1 : 0.55, opacity: on ? 1 : 0.5 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32, mass: 0.8, delay: Math.abs(i - eff) * 0.012 }}
              />
            );
          })}
        </div>
      </div>
    );
  }
);
LevelBars.displayName = "LevelBars";

export { LevelBars };
