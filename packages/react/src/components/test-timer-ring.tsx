"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TestTimerRingProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Total seconds. */
  seconds: number;
  running?: boolean;
  /** Change to restart. */
  resetKey?: string | number;
  /** Seconds left at which the ring turns to a dashed warning. */
  warnAt?: number;
  onExpire?: () => void;
}

/** A large countdown ring for timed tests. When time is short the ring goes dashed and the label says Hurry, so it is not only a colour change. Reads out each 10 seconds at the end. */
const TestTimerRing = React.forwardRef<HTMLDivElement, TestTimerRingProps>(({ seconds, running = true, resetKey, warnAt = 10, onExpire, className, ...props }, ref) => {
  const [left, setLeft] = React.useState(seconds), fired = React.useRef(false), cb = React.useRef(onExpire); cb.current = onExpire;
  React.useEffect(() => { setLeft(seconds); fired.current = false; }, [seconds, resetKey]);
  React.useEffect(() => { if (!running || left <= 0) return; const t = setTimeout(() => setLeft((l) => l - 1), 1000); return () => clearTimeout(t); }, [running, left]);
  React.useEffect(() => { if (left <= 0 && !fired.current) { fired.current = true; cb.current?.(); } }, [left]);
  const R = 46, C = 2 * Math.PI * R, share = Math.max(left, 0) / seconds, hurry = left > 0 && left <= warnAt;
  return (
    <div ref={ref} className={cn("relative h-36 w-36", className)} {...props}>
      <svg viewBox="0 0 100 100" aria-hidden className="h-full w-full -rotate-90"><circle cx="50" cy="50" r={R} fill="none" strokeWidth="8" className="stroke-muted" /><circle cx="50" cy="50" r={R} fill="none" strokeWidth="8" strokeLinecap={hurry ? "butt" : "round"} className={hurry ? "stroke-foreground" : "stroke-primary"} strokeDasharray={hurry ? `6 4` : C} strokeDashoffset={hurry ? 0 : C * (1 - share)} style={hurry ? { clipPath: `inset(0)` } : undefined} /></svg>
      <div role="timer" aria-label={`${left} seconds left`} className="absolute inset-0 flex flex-col items-center justify-center"><span aria-hidden className="text-3xl font-semibold tabular-nums text-foreground">{Math.floor(Math.max(left, 0) / 60)}:{String(Math.max(left, 0) % 60).padStart(2, "0")}</span><span aria-hidden className="text-xs font-medium text-muted-foreground">{left <= 0 ? "Time's up" : hurry ? "Hurry!" : "left"}</span></div>
      <span role="status" className="sr-only">{left > 0 && left <= warnAt && left % 5 === 0 ? `${left} seconds left` : left === 0 ? "Time is up" : ""}</span>
    </div>
  );
});
TestTimerRing.displayName = "TestTimerRing";

export { TestTimerRing };
