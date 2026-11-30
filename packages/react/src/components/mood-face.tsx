"use client";

import * as React from "react";
import { motion, useReducedMotion, useTransform, useMotionValue } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

const DEFAULT_MOODS = ["Rough", "Low", "Fine", "Good", "Great"];

export interface MoodFaceProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string;
  /** Five words, worst to best. */
  moods?: readonly [string, string, string, string, string];
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  "aria-label": string;
}

/** Mood slider: the face's mouth, brows, eyes and skin tone interpolate from a single 0..max value. */
const MoodFace = React.forwardRef<HTMLDivElement, MoodFaceProps>(
  ({ label, moods = DEFAULT_MOODS, value, defaultValue = 7, onValueChange, max = 10, className, "aria-label": ariaLabel, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const v = clamp(value ?? inner, 0, max);
    const m = useMotionValue(v / max);
    const track = React.useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    React.useEffect(() => {
      m.set(v / max);
    }, [v, max, m]);
    const skin = useTransform(m, [0, 0.5, 1], ["#d98a7a", "#f0c46c", "#9fc48a"]);
    const mouth = useTransform(m, (t) => `M 40 78 Q 60 ${(78 + (t - 0.5) * 2 * 20).toFixed(1)} 80 78`);
    const browL = useTransform(m, (t) => `M 36 ${(44 - (0.5 - t) * 8).toFixed(1)} L 50 ${(44 + (0.5 - t) * 8).toFixed(1)}`);
    const browR = useTransform(m, (t) => `M 70 ${(44 + (0.5 - t) * 8).toFixed(1)} L 84 ${(44 - (0.5 - t) * 8).toFixed(1)}`);
    const sq = useTransform(m, [0, 0.5, 1], [3.5, 5.5, 4.5]);
    const set = (n: number) => {
      const next = clamp(Math.round(n), 0, max);
      if (next === v) return;
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const fromX = (x: number) => {
      const r = track.current?.getBoundingClientRect();
      if (!r || r.width === 0) return;
      set(clamp((x - r.left) / r.width, 0, 1) * max);
    };
    const word = moods[Math.min(4, Math.floor((v / max) * 5))];
    const pct = (v / max) * 100;
    return (
      <div ref={ref} className={cn("w-full max-w-xs", className)} {...props}>
        <div className="mb-3 flex items-center gap-3">
          <svg viewBox="0 0 120 120" className="size-16" aria-hidden="true">
            <motion.circle cx="60" cy="60" r="52" style={{ fill: skin }} />
            <motion.path d={browL} className="stroke-foreground/70" strokeWidth={4} strokeLinecap="round" fill="none" />
            <motion.path d={browR} className="stroke-foreground/70" strokeWidth={4} strokeLinecap="round" fill="none" />
            <motion.ellipse style={{ ry: sq }} className="fill-foreground/80" cx={46} cy={58} rx={4.5} />
            <motion.ellipse style={{ ry: sq }} className="fill-foreground/80" cx={74} cy={58} rx={4.5} />
            <motion.path d={mouth} className="stroke-foreground/80" strokeWidth={5} strokeLinecap="round" fill="none" />
          </svg>
          <div>
            {label && <span className="block text-sm font-medium text-foreground">{label}</span>}
            <output className="text-sm text-muted-foreground">
              {word} <small className="tabular-nums">{v}/{max}</small>
            </output>
          </div>
        </div>
        <div
          ref={track}
          className="relative h-11 touch-none"
          onPointerDown={(e) => {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            fromX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.buttons) fromX(e.clientX);
          }}
        >
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-border" />
          <motion.div className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary" initial={false} animate={{ width: `${pct}%` }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 20 }} />
          <motion.button
            type="button"
            role="slider"
            aria-label={ariaLabel}
            aria-valuemin={0}
            aria-valuemax={max}
            aria-valuenow={v}
            aria-valuetext={`${word}, ${v} out of ${max}`}
            className="absolute top-1/2 -ml-[11px] -mt-[11px] size-[22px] rounded-full border-2 border-primary bg-background shadow-sm after:absolute after:-inset-3 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            initial={false}
            animate={{ left: `${pct}%` }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 20 }}
            onKeyDown={(e) => {
              const map: Record<string, number> = { ArrowRight: v + 1, ArrowUp: v + 1, ArrowLeft: v - 1, ArrowDown: v - 1, Home: 0, End: max };
              if (!(e.key in map)) return;
              e.preventDefault();
              set(map[e.key]);
            }}
          />
        </div>
      </div>
    );
  }
);
MoodFace.displayName = "MoodFace";

export { MoodFace };
