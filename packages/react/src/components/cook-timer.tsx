"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { formatDuration } from "./food-utils";

export interface CookTimerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Length in seconds. */
  seconds: number;
  label?: string;
  onDone?: () => void;
  autoStart?: boolean;
}

/** Countdown with start, pause and reset. Counts from timestamps so a throttled tab does not drift. */
const CookTimer = React.forwardRef<HTMLDivElement, CookTimerProps>(({ seconds, label = "Timer", onDone, autoStart = false, className, ...props }, ref) => {
  const [left, setLeft] = React.useState(seconds);
  const [running, setRunning] = React.useState(autoStart);
  const doneRef = React.useRef(onDone);
  doneRef.current = onDone;
  React.useEffect(() => { setLeft(seconds); }, [seconds]);
  React.useEffect(() => {
    if (!running) return;
    const end = Date.now() + left * 1000;
    const id = setInterval(() => {
      const r = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(r);
      if (r === 0) { clearInterval(id); setRunning(false); doneRef.current?.(); }
    }, 250);
    return () => clearInterval(id);
    // restart the clock only when running flips, not on every tick
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);
  const finished = left === 0;
  const btn = "min-h-8 cursor-pointer rounded-lg border border-border px-3 text-xs font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("inline-flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2", className)} {...props}>
      <span role="timer" aria-label={label} className={cn("min-w-14 text-lg font-semibold tabular-nums", finished && "text-primary")}>{formatDuration(left)}</span>
      {finished ? <span role="status" className="text-xs font-medium text-primary">Done</span> : (
        <button type="button" onClick={() => setRunning((r) => !r)} className={btn}>{running ? "Pause" : left < seconds ? "Resume" : "Start"}</button>
      )}
      <button type="button" onClick={() => { setRunning(false); setLeft(seconds); }} className={btn}>Reset</button>
    </div>
  );
});
CookTimer.displayName = "CookTimer";

export { CookTimer };
