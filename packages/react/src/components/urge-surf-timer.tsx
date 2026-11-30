"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface UrgeSurfTimerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Length of the wait in seconds. */
  seconds?: number;
  /** Called when the wait ends. */
  onFinish?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const STAGES = ["Notice it", "Rising", "Peak", "Easing", "Passed"] as const;
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** A timer for riding out an urge instead of acting on it. The wait is split in four stages named in words, the current stage is filled, and the clock shows time left. Ends on Passed. */
const UrgeSurfTimer = React.forwardRef<HTMLDivElement, UrgeSurfTimerProps>(({ seconds = 600, onFinish, className, ...props }, ref) => {
  const [left, setLeft] = React.useState(seconds), [run, setRun] = React.useState(false), cb = React.useRef(onFinish); cb.current = onFinish;
  React.useEffect(() => { setLeft(seconds); setRun(false); }, [seconds]);
  React.useEffect(() => { if (!run) return; const t = setInterval(() => setLeft((l) => (l > 0 ? l - 1 : 0)), 1000); return () => clearInterval(t); }, [run]);
  React.useEffect(() => { if (run && left === 0) { setRun(false); cb.current?.(); } }, [left, run]);
  const fin = left === 0, started = left < seconds, stage = fin ? 4 : Math.min(3, Math.floor(((seconds - left) / seconds) * 4));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">Ride the urge</p><p role="timer" aria-label="Time left" className="text-2xl font-semibold tabular-nums text-foreground">{mmss(left)}</p></div>
      <ol className="mt-2 grid grid-cols-5 gap-1">{STAGES.map((s, i) => (
        <li key={s} aria-current={started || fin ? (i === stage ? "step" : undefined) : undefined} className={cn("flex min-h-10 items-center justify-center rounded-md border-2 px-0.5 text-center text-xs font-semibold", (started || fin) && i === stage ? "border-foreground bg-foreground text-background" : i < stage ? "border-foreground text-foreground" : "border-border text-muted-foreground")}>{s}</li>
      ))}</ol>
      <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">{fin ? "The urge passed. You did not act on it." : run ? "Breathe and watch it rise and fall. Do not act yet." : started ? "Paused." : "Start the wait. Most urges ease within ten minutes."}</p>
      <div className="mt-2 flex gap-2">
        {!fin && <button type="button" onClick={() => setRun(!run)} className={cn("min-h-10 rounded-md border-2 border-foreground px-4 text-sm font-semibold text-foreground", focus)}>{run ? "Pause" : started ? "Resume" : "Start wait"}</button>}
        {(started || fin) && <button type="button" onClick={() => { setRun(false); setLeft(seconds); }} className={cn("min-h-10 rounded-md px-2 text-sm text-foreground underline underline-offset-2", focus)}>Reset</button>}
      </div>
    </div>
  );
});
UrgeSurfTimer.displayName = "UrgeSurfTimer";

export { UrgeSurfTimer };
