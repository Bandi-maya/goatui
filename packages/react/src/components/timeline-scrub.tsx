"use client";

import * as React from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export interface TimelineMilestone {
  year: number;
  title: string;
  detail?: string;
  /** Number shown counting up beside the milestone, e.g. headcount. */
  metric?: number;
  metricLabel?: string;
}

function Count({ to }: { to: number }) {
  const mv = useMotionValue(to);
  const reduce = useReducedMotion();
  const [v, setV] = React.useState(to);
  useMotionValueEvent(mv, "change", (l) => setV(Math.round(l)));
  React.useEffect(() => {
    if (reduce) mv.set(to);
    else {
      const c = animate(mv, to, { type: "spring", stiffness: 140, damping: 22 });
      return () => c.stop();
    }
  }, [to, reduce, mv]);
  return <>{v}</>;
}

export interface TimelineScrubProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  milestones: readonly TimelineMilestone[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (year: number) => void;
  "aria-label": string;
}

/** Drag through the years; milestones pop as you pass and the metric counts up. */
const TimelineScrub = React.forwardRef<HTMLDivElement, TimelineScrubProps>(
  ({ milestones, value, defaultValue, onValueChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const sorted = React.useMemo(() => [...milestones].sort((a, b) => a.year - b.year), [milestones]);
    const Y0 = sorted[0]?.year ?? 0;
    const Y1 = sorted[sorted.length - 1]?.year ?? 1;
    const span = Math.max(1, Y1 - Y0);
    const [inner, setInner] = React.useState(defaultValue ?? Y0);
    const year = clamp(value ?? inner, Y0, Y1);
    const setYear = (y: number) => {
      const t = clamp(Math.round(y), Y0, Y1);
      if (value === undefined) setInner(t);
      if (t !== year) onValueChange?.(t);
    };
    const t = (year - Y0) / span;
    const m = useSpring(t, { stiffness: 360, damping: 30 });
    React.useEffect(() => {
      if (reduce) m.jump(t);
      else m.set(t);
    }, [t, m, reduce]);
    const left = useTransform(m, (x) => `${x * 100}%`);
    const fill = useTransform(m, (x) => `${x * 100}%`);
    const track = React.useRef<HTMLDivElement>(null);
    const scrubbing = React.useRef(false);
    const fromClientX = (clientX: number) => {
      const r = track.current?.getBoundingClientRect();
      if (!r) return;
      setYear(Y0 + clamp((clientX - r.left) / r.width, 0, 1) * span);
    };
    const ev = [...sorted].reverse().find((e) => e.year <= year) ?? sorted[0];
    const T = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 420, damping: 30 } as const);
    return (
      <div ref={ref} className={cn("w-full max-w-lg rounded-xl border border-border bg-card p-4", className)} {...props}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{ariaLabel}</span>
          <output className="text-lg font-semibold tabular-nums text-foreground">{year}</output>
        </div>
        <div
          ref={track}
          className="relative flex h-14 cursor-pointer touch-none items-center"
          onPointerDown={(e) => {
            scrubbing.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            fromClientX(e.clientX);
          }}
          onPointerMove={(e) => scrubbing.current && fromClientX(e.clientX)}
          onPointerUp={() => (scrubbing.current = false)}
          onPointerCancel={() => (scrubbing.current = false)}
        >
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-border" />
          <motion.div className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary" style={{ width: fill }} />
          {sorted.map((e) => (
            <motion.i
              key={e.year}
              className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ left: `${((e.year - Y0) / span) * 100}%` }}
              animate={{ scale: e.year <= year ? 1.5 : 1, backgroundColor: e.year <= year ? "hsl(var(--primary))" : "hsl(var(--border))" }}
              transition={T}
            />
          ))}
          <motion.div
            className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-card shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            role="slider"
            tabIndex={0}
            aria-label={ariaLabel}
            aria-valuemin={Y0}
            aria-valuemax={Y1}
            aria-valuenow={year}
            aria-valuetext={ev ? `${year}, ${ev.title}` : String(year)}
            style={{ left }}
            animate={{ scale: scrubbing.current ? 1.14 : 1 }}
            transition={T}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                e.preventDefault();
                setYear(year + 1);
              } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                e.preventDefault();
                setYear(year - 1);
              } else if (e.key === "Home") {
                e.preventDefault();
                setYear(Y0);
              } else if (e.key === "End") {
                e.preventDefault();
                setYear(Y1);
              }
            }}
          />
        </div>
        <div className="mt-1 flex justify-between text-[10px] tabular-nums text-muted-foreground" aria-hidden="true">
          <span>{Y0}</span>
          <span>{Y1}</span>
        </div>
        {ev && (
          <div className="mt-3 flex items-end justify-between gap-4 rounded-lg bg-muted/50 p-3" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={ev.year} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }} className="flex flex-col">
                <b className="text-sm font-semibold text-foreground">{ev.title}</b>
                {ev.detail && <span className="text-xs text-muted-foreground">{ev.detail}</span>}
              </motion.div>
            </AnimatePresence>
            {ev.metric !== undefined && (
              <div className="flex flex-col items-end">
                <strong className="text-xl font-bold tabular-nums text-foreground">
                  <Count to={ev.metric} />
                </strong>
                {ev.metricLabel && <small className="text-[10px] uppercase tracking-wide text-muted-foreground">{ev.metricLabel}</small>}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);
TimelineScrub.displayName = "TimelineScrub";

export { TimelineScrub };
