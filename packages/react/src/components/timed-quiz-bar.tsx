"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TimedQuizBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Seconds for the whole question. */
  seconds: number;
  /** Change this to restart the countdown, for example the question number. */
  resetKey?: string | number;
  paused?: boolean;
  onExpire?: () => void;
  /** Seconds left at which the bar turns urgent. */
  warnAt?: number;
}

/** A countdown bar for timed questions. Counts down per second, turns solid dark near the end, and calls onExpire once at zero. */
const TimedQuizBar = React.forwardRef<HTMLDivElement, TimedQuizBarProps>(({ seconds, resetKey, paused = false, onExpire, warnAt = 5, className, ...props }, ref) => {
  const [left, setLeft] = React.useState(seconds);
  const fired = React.useRef(false);
  const cb = React.useRef(onExpire);
  cb.current = onExpire;
  React.useEffect(() => { setLeft(seconds); fired.current = false; }, [seconds, resetKey]);
  React.useEffect(() => {
    if (paused || left <= 0) return;
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
  }, [left, paused]);
  React.useEffect(() => { if (left <= 0 && !fired.current) { fired.current = true; cb.current?.(); } }, [left]);
  const urgent = left <= warnAt;
  return (
    <div ref={ref} className={cn("flex items-center gap-3", className)} {...props}>
      <div role="progressbar" aria-label="Time left" aria-valuemin={0} aria-valuemax={seconds} aria-valuenow={Math.max(left, 0)} className="h-2 flex-1 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full transition-[width] duration-1000 ease-linear", urgent ? "bg-destructive" : "bg-primary")} style={{ width: `${(Math.max(left, 0) / seconds) * 100}%` }} /></div>
      <span className="w-10 text-right text-sm tabular-nums text-foreground" role="timer" aria-live="off">{Math.floor(Math.max(left, 0) / 60)}:{String(Math.max(left, 0) % 60).padStart(2, "0")}</span>
    </div>
  );
});
TimedQuizBar.displayName = "TimedQuizBar";

export { TimedQuizBar };
